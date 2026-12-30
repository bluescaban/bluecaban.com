/**
 * KotoFlow fixtures + pure grading logic (Build Plan §14.3).
 * 15 beginner JLPT N5 cards; deterministic A/B assignment; forgiving
 * pronunciation/typing grader with tiered confidence feedback.
 */

export type ExperimentVariant = "static" | "adaptive";

export interface KotoCard {
  id: string;
  kana: string;
  kanji?: string[];
  romaji: string;
  english: string;
  topic: "greetings" | "food" | "travel" | "daily";
  difficulty: 1 | 2 | 3;
}

export const KOTOFLOW_CARDS: KotoCard[] = [
  { id: "ohayo", kana: "おはよう", kanji: ["おはようございます"], romaji: "ohayou", english: "good morning", topic: "greetings", difficulty: 1 },
  { id: "konnichiwa", kana: "こんにちは", romaji: "konnichiwa", english: "hello / good afternoon", topic: "greetings", difficulty: 1 },
  { id: "arigatou", kana: "ありがとう", kanji: ["ありがとうございます"], romaji: "arigatou", english: "thank you", topic: "greetings", difficulty: 1 },
  { id: "sumimasen", kana: "すみません", romaji: "sumimasen", english: "excuse me / sorry", topic: "greetings", difficulty: 2 },
  { id: "mizu", kana: "みず", kanji: ["水"], romaji: "mizu", english: "water", topic: "food", difficulty: 1 },
  { id: "gohan", kana: "ごはん", kanji: ["ご飯", "御飯"], romaji: "gohan", english: "rice / meal", topic: "food", difficulty: 1 },
  { id: "oishii", kana: "おいしい", kanji: ["美味しい"], romaji: "oishii", english: "delicious", topic: "food", difficulty: 2 },
  { id: "eki", kana: "えき", kanji: ["駅"], romaji: "eki", english: "station", topic: "travel", difficulty: 1 },
  { id: "tiket", kana: "きっぷ", kanji: ["切符"], romaji: "kippu", english: "ticket", topic: "travel", difficulty: 2 },
  { id: "michi", kana: "みち", kanji: ["道"], romaji: "michi", english: "road / way", topic: "travel", difficulty: 2 },
  { id: "asa", kana: "あさ", kanji: ["朝"], romaji: "asa", english: "morning", topic: "daily", difficulty: 1 },
  { id: "yoru", kana: "よる", kanji: ["夜"], romaji: "yoru", english: "night", topic: "daily", difficulty: 1 },
  { id: "gakkou", kana: "がっこう", kanji: ["学校"], romaji: "gakkou", english: "school", topic: "daily", difficulty: 3 },
  { id: "tomodachi", kana: "ともだち", kanji: ["友達"], romaji: "tomodachi", english: "friend", topic: "daily", difficulty: 3 },
  { id: "benkyou", kana: "べんきょう", kanji: ["勉強"], romaji: "benkyou", english: "study", topic: "daily", difficulty: 3 },
];

export interface LearnerProfile {
  goalTopic: KotoCard["topic"];
  variant: ExperimentVariant;
}

export interface ReviewEvent {
  cardId: string;
  mode: "voice" | "tap" | "type";
  passed: boolean;
  tier: GradeTier;
  durationMs: number;
}

export type GradeTier = "clear" | "close" | "needs-work";

export interface GradeResult {
  tier: GradeTier;
  passed: boolean;
  hint: string;
}

/** Deterministic 50/50 assignment from a visitor id hash. */
export function assignVariant(visitorId: string): ExperimentVariant {
  let hash = 0;
  for (let i = 0; i < visitorId.length; i += 1) {
    hash = (hash * 31 + visitorId.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 2 === 0 ? "adaptive" : "static";
}

/** Lowercase, strip punctuation, fold macrons/long vowels for forgiving grading. */
export function normalizeRomaji(input: string): string {
  return input
    .toLowerCase()
    .replace(/[ōö]/g, "ou")
    .replace(/[ūü]/g, "uu")
    .replace(/[^a-z]/g, "");
}

function editDistance(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0
    )
  );
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

/**
 * Forgiving grader: exact normalized match = clear; edit distance 1
 * (or a dropped doubled consonant / long vowel) = close with a targeted
 * hint; otherwise needs-work with the answer revealed kindly.
 */
export function gradeAnswer(input: string, card: KotoCard): GradeResult {
  const cleanedJp = input.replace(/[\s。、！？!?]/g, "");
  if (
    cleanedJp.length > 0 &&
    (cleanedJp === card.kana || card.kanji?.includes(cleanedJp))
  ) {
    return {
      tier: "clear",
      passed: true,
      hint: "Clear — that matches naturally.",
    };
  }

  const guess = normalizeRomaji(input);
  const answer = normalizeRomaji(card.romaji);

  if (guess === answer) {
    return {
      tier: "clear",
      passed: true,
      hint: "Clear — that matches naturally.",
    };
  }

  const squashedGuess = guess.replace(/([a-z])\1/g, "$1");
  const squashedAnswer = answer.replace(/([a-z])\1/g, "$1");
  const distance = editDistance(guess, answer);

  if (
    squashedGuess === squashedAnswer ||
    (distance === 1 && guess.length >= 4)
  ) {
    return {
      tier: "close",
      passed: true,
      hint: `Close — almost. The natural form is “${card.romaji}”: mind doubled consonants and long vowels. Try it once more or tap through.`,
    };
  }

  return {
    tier: "needs-work",
    passed: false,
    hint: `Not quite — “${card.kana}” is “${card.romaji}” (${card.english}). You’ll see it again soon; no penalty, just repetition.`,
  };
}

/** Deterministic 3-option shuffle (seeded by card id + session seed). */
export function buildOptions(card: KotoCard, seed: number): KotoCard[] {
  const others = KOTOFLOW_CARDS.filter((c) => c.id !== card.id);
  let h = seed;
  for (const ch of card.id) h = (h * 33 + ch.charCodeAt(0)) | 0;
  const pick = (offset: number) =>
    others[Math.abs(h + offset * 7) % others.length];
  const options = [card, pick(1), pick(2)];
  // rotate deterministically by seed so correct answer position varies
  const rot = Math.abs(h) % 3;
  return [...options.slice(rot), ...options.slice(0, rot)];
}

/** Adaptive ordering: weak topics/difficulties resurface first (variant B). */
export function orderForAdaptive(
  cards: KotoCard[],
  weaknesses: Record<string, number>
): KotoCard[] {
  return [...cards].sort((a, b) => {
    const score = (c: KotoCard) =>
      (weaknesses[c.topic] ?? 0) * 2 + (weaknesses[c.id] ?? 0) * 3 - c.difficulty;
    return score(b) - score(a);
  });
}

export function whyThisCard(
  card: KotoCard,
  variant: ExperimentVariant,
  weaknesses: Record<string, number>
): string {
  if (variant === "static") {
    return `Static deck (Variant A): cards rotate in fixed JLPT N5 order regardless of performance. “${card.kana}” is a ${card.topic} word at difficulty ${card.difficulty}/3.`;
  }
  const weakTopic = (weaknesses[card.topic] ?? 0) > 0;
  return `Adaptive path (Variant B): “${card.kana}” resurfaced because ${
    weakTopic
      ? `your ${card.topic} answers have been shaky`
      : "its difficulty matches your current mastery band"
  }. Difficulty ${card.difficulty}/3 · topic ${card.topic}. Misses here come back sooner; clears graduate to longer gaps.`;
}
