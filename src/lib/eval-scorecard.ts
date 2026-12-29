import scorecardData from "./eval-scorecard.json";

export interface EvalScorecard {
  generatedAt: string;
  model: string;
  total: number;
  passed: number;
  passRate: number;
  latencyMs: { avg: number; p95: number; max: number };
  perCategory: Record<
    string,
    { total: number; passed: number; passRate: number }
  >;
  failures: { id: string; category: string; reasons: string[] }[];
}

export const EVAL_SCORECARD = scorecardData as EvalScorecard;
