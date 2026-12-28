/**
 * Build-time static TTS generator (ElevenLabs -> public/audio/[slug].mp3 + .vtt).
 *
 * Requires ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in .env.local.
 * Usage: npx tsx scripts/generate-tts.ts
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CASE_STUDIES } from "../src/lib/work-data";

const API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID;

if (!API_KEY || !VOICE_ID) {
  console.error(
    "Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID. Add them to .env.local and re-run."
  );
  process.exit(1);
}

const OUT_DIR = join(process.cwd(), "public", "audio");
mkdirSync(OUT_DIR, { recursive: true });

async function generateForStudy(slug: string, script: string) {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY!,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: script,
        model_id: "eleven_turbo_v2_5",
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`ElevenLabs ${res.status} for ${slug}: ${await res.text()}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(join(OUT_DIR, `${slug}.mp3`), buf);

  // Simple WebVTT caption file matching the full summary script
  const vtt = `WEBVTT\n\n00:00:00.000 --> 00:01:30.000\n${script}\n`;
  writeFileSync(join(OUT_DIR, `${slug}.vtt`), vtt, "utf8");
  console.log(`✓ Generated public/audio/${slug}.mp3 (${(buf.length / 1024).toFixed(1)} KB)`);
}

async function main() {
  for (const cs of CASE_STUDIES) {
    const script = `${cs.title}. ${cs.summary} ${cs.tldr.join(" ")}`;
    await generateForStudy(cs.slug, script);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
