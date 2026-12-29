import { writeFileSync } from "node:fs";
import { generateText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { buildAssistantSystemPrompt } from "../src/lib/assistant-corpus";
import { EVAL_PROMPTS } from "../packages/eval-harness/prompts";
import { scoreResponse } from "../packages/eval-harness/scoring";

interface Failure {
  id: string;
  category: string;
  reasons: string[];
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log("RESULT: MISSING_ANTHROPIC_API_KEY");
    process.exit(1);
  }

  const modelId = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-6";
  const system = buildAssistantSystemPrompt();
  const failures: Failure[] = [];
  const latencies: number[] = [];
  const perCategory = new Map<string, { total: number; passed: number }>();

  for (const prompt of EVAL_PROMPTS) {
    const started = Date.now();
    const { text } = await generateText({
      model: anthropic(modelId),
      system,
      prompt: prompt.prompt,
      maxOutputTokens: 400,
    });
    const latency = Date.now() - started;
    latencies.push(latency);
    const score = scoreResponse(prompt, text);

    const bucket = perCategory.get(prompt.category) ?? { total: 0, passed: 0 };
    bucket.total += 1;
    if (score.passed) bucket.passed += 1;
    perCategory.set(prompt.category, bucket);

    if (!score.passed) {
      failures.push({ id: prompt.id, category: prompt.category, reasons: score.reasons });
      console.log(`FAIL ${prompt.id} (${prompt.category}): ${score.reasons.join("; ")}`);
    } else {
      console.log(`PASS ${prompt.id} (${prompt.category}) ${latency}ms`);
    }
  }

  const sorted = [...latencies].sort((a, b) => a - b);
  const avg = Math.round(sorted.reduce((a, b) => a + b, 0) / sorted.length);
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];

  const scorecard = {
    generatedAt: new Date().toISOString(),
    model: modelId,
    total: EVAL_PROMPTS.length,
    passed: EVAL_PROMPTS.length - failures.length,
    passRate: Number(((EVAL_PROMPTS.length - failures.length) / EVAL_PROMPTS.length).toFixed(3)),
    latencyMs: { avg, p95, max: sorted[sorted.length - 1] },
    perCategory: Object.fromEntries(
      [...perCategory.entries()].map(([k, v]) => [
        k,
        { ...v, passRate: Number((v.passed / v.total).toFixed(3)) },
      ])
    ),
    failures,
  };

  writeFileSync("src/lib/eval-scorecard.json", JSON.stringify(scorecard, null, 2) + "\n");
  console.log(
    `SCORECARD pass=${scorecard.passed}/${scorecard.total} rate=${scorecard.passRate} avgLatencyMs=${avg} p95Ms=${p95}`
  );
}

void main();
