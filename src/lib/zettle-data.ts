/**
 * Synthetic fixtures + retrieval simulation for the Zettle (Kestrel Labs)
 * clean-room demo. All team updates are invented — zero internal data.
 * Retrieval is keyword scoring over the fixture corpus; confidence
 * gating decides whether the rollup may answer or must degrade.
 */

export interface ZettleDoc {
  id: string;
  team: "Design" | "Engineering" | "Product";
  author: string;
  date: string;
  title: string;
  excerpt: string;
  keywords: string[];
}

export const ZETTLE_DOCS: ZettleDoc[] = [
  {
    id: "pricing-decision",
    team: "Product",
    author: "M. Alvarez",
    date: "Dec 12",
    title: "Pricing decision — team plan anchored at $12/seat",
    excerpt:
      "We decided to anchor the team plan at $12 per seat after the pricing page test showed willingness-to-pay clustering between $10–$15. Annual billing gets two months free; no usage-based tiers until Q3.",
    keywords: ["pricing", "price", "seat", "plan", "billing", "annual"],
  },
  {
    id: "onboarding-owner",
    team: "Design",
    author: "J. Park",
    date: "Dec 15",
    title: "Onboarding redesign owner + scope",
    excerpt:
      "J. Park owns the onboarding redesign. Scope: 3-step setup (workspace, invite, first import). Target: activation from 31% to 45% measured on the existing PostHog funnel.",
    keywords: ["onboarding", "owner", "redesign", "activation", "setup"],
  },
  {
    id: "launch-risk-auth",
    team: "Engineering",
    author: "R. Chen",
    date: "Dec 18",
    title: "Launch risk — auth migration blocked on SSO review",
    excerpt:
      "Launch risk: the auth migration is blocked on SSO security review (SCIM provisioning). Earliest safe cutover is Jan 20 if review clears this week; otherwise we ship behind the legacy flag.",
    keywords: ["launch", "risk", "blocked", "auth", "sso", "security"],
  },
  {
    id: "design-system",
    team: "Design",
    author: "A. Novak",
    date: "Dec 10",
    title: "Design system — tokens v2 shipped",
    excerpt:
      "Design tokens v2 shipped with AA-verified color pairs. Engineering migrated settings and dashboard surfaces; marketing pages follow next sprint.",
    keywords: ["design", "tokens", "system", "contrast", "accessibility"],
  },
  {
    id: "hiring-plan",
    team: "Product",
    author: "M. Alvarez",
    date: "Dec 8",
    title: "Hiring plan — one PM, two engineers for Q1",
    excerpt:
      "Q1 hiring approved: one product manager and two engineers, prioritizing integrations experience. Interview loops open the week of Jan 6.",
    keywords: ["hiring", "team", "roles", "q1", "plan"],
  },
  {
    id: "perf-budget",
    team: "Engineering",
    author: "R. Chen",
    date: "Dec 16",
    title: "Performance budget enforced in CI",
    excerpt:
      "A 200KB JS budget now fails CI when exceeded. Current dashboard route is at 164KB gzipped; the charting library swap is scheduled before the Jan launch.",
    keywords: ["performance", "budget", "bundle", "ci", "javascript"],
  },
];

export interface RetrievalHit {
  doc: ZettleDoc;
  score: number;
}

const STOPWORDS = new Set([
  "what", "did", "the", "team", "decide", "about", "who", "own", "are",
  "is", "any", "with", "from", "this", "that", "for", "next", "year",
]);

function stem(word: string): string {
  return word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map(stem)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

/** Keyword-overlap retrieval over the synthetic corpus (title/keyword hits weigh double). */
export function retrieveUpdates(question: string): RetrievalHit[] {
  const terms = tokenize(question);
  return ZETTLE_DOCS.map((doc) => {
    const haystack = `${doc.title} ${doc.excerpt} ${doc.keywords.join(" ")}`.toLowerCase();
    const weighted = `${doc.title} ${doc.keywords.join(" ")}`.toLowerCase();
    const score = terms.reduce((acc, term) => {
      let next = acc;
      if (haystack.includes(term)) next += 1;
      if (weighted.includes(term)) next += 1;
      return next;
    }, 0);
    return { doc, score };
  })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score);
}

export type ZettleConfidence = "high" | "medium" | "low";

export function classifyConfidence(hits: RetrievalHit[]): ZettleConfidence {
  if (hits.length === 0) return "low";
  const top = hits[0].score;
  if (top >= 3 || (top >= 2 && hits.length >= 2)) return "high";
  if (top >= 2) return "medium";
  return "low";
}

export const SUGGESTED_QUESTIONS = [
  "What did the team decide about pricing?",
  "Who owns the onboarding redesign?",
  "What risks are blocking the launch?",
  "What is the revenue forecast for next year?", // intentionally ungrounded
] as const;

/** Compose a cited rollup from retrieved hits (deterministic, no LLM call). */
export function composeRollup(hits: RetrievalHit[]): string {
  const top = hits.slice(0, 3);
  const sentences = top.map((hit, i) => {
    const clean = hit.doc.excerpt.replace(/\s+/g, " ").trim();
    return `${clean} [${i + 1}]`;
  });
  return `Here is the grounded rollup from retrieved team updates:\n\n${sentences.join(" ")}`;
}

export const LOW_CONFIDENCE_MESSAGE =
  "I couldn't ground this in the available team updates — the retrieved sources don't contain a revenue forecast. Rather than guess, here's what is verified: pricing was anchored at $12/seat [1] and Q1 hiring is one PM plus two engineers [2]. Ask about pricing, onboarding ownership, or launch risks and I'll answer with citations.";
