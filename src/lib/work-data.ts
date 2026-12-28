export interface CaseStudyQA {
  question: string;
  answer: string;
  details: string[];
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  flagship: boolean;
  anonymized?: boolean;
  role: string;
  timeline: string;
  team: string;
  tools: string[];
  outcomeHighlight: string;
  tldr: string[];
  liveDemoUrl?: string;
  repoUrl?: string;
  audioSrc?: string;
  heroVideoSrc?: string;
  qaSections: CaseStudyQA[];
}

const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "trellis-partner-hub",
    number: "01",
    title: "Trellis Partner Hub",
    subtitle: "Agentic B2B Commerce & Human-in-the-Loop Approval (Clean-Room Demo)",
    summary:
      "Clean-room white-label rebuild of an enterprise partner commerce workflow pairing AI deal recommendations with human-in-the-loop financial approval.",
    flagship: true,
    role: "Product Designer & Prototyper",
    timeline: "[TODO: X weeks]",
    team: "Product Design, Engineering, Alliance Managers (5-partner research)",
    tools: ["Cursor", "Next.js", "TypeScript", "Signal UI", "Figma"],
    outcomeHighlight: "2025 Innovation Award · Validated with 5 alliance managers",
    tldr: [
      "Rebuilt an enterprise B2B partner commerce workflow as a passwordless, 100% synthetic clean-room demo (Trellis Cloud).",
      "Research with 5 alliance managers revealed distrust of autonomous AI actions—shifting the architecture to 'AI suggests, humans approve money.'",
      "Paired deal calculator, recommender, and explicit diff/approval gates before any commitment.",
    ],
    qaSections: [
      {
        question: "What problem did alliance managers have?",
        answer:
          "Alliance managers had to stitch together pricing, partner eligibility, and incentive rules across disconnected tools while worrying that automated AI recommendations could make costly errors.",
        details: [
          "5 partner interviews highlighted that transparency into why an AI suggested a deal mattered more than raw speed.",
          "Managers needed clear human-in-the-loop checkpoints before quotes or incentives were finalized.",
        ],
      },
      {
        question: "How did we keep humans in control of AI actions?",
        answer:
          "Every AI-generated recommendation surfaces inline rationale, editable parameters, and an explicit approval step before any financial state changes.",
        details: [
          "Separated exploratory AI recommendations from commitment actions with clear visual hierarchy.",
          "Added undoable drafts and plain-language summaries of what changed.",
        ],
      },
      {
        question: "What changed after testing?",
        answer:
          "Partner trust increased when the interface exposed reasoning and required human sign-off on monetary changes; verified quantitative metrics are tracked as [TODO: X% faster quote prep].",
        details: [
          "Recognized with a 2025 Innovation Award.",
          "Rebuilt as a clean-room public demo with 100% synthetic Trellis Cloud data to respect client NDAs.",
        ],
      },
    ],
  },
  {
    slug: "portfolio-ai-evals",
    number: "02",
    title: "Portfolio AI Assistant + Live Eval Suite",
    subtitle: "Grounded Recruiter Q&A with a Public 40-Prompt Vitest Scorecard",
    summary:
      "A grounded AI assistant built into bluecaban.com with inline citations, refusal UX for out-of-scope questions, and an automated 40-prompt evaluation harness.",
    flagship: true,
    role: "AI Native Product Designer & Builder (Self-Initiated)",
    timeline: "[TODO: X weeks]",
    team: "Solo build + 5-recruiter usability test",
    tools: ["Next.js", "Vercel AI SDK", "TypeScript", "Vitest", "PostHog"],
    outcomeHighlight: "40-prompt automated eval suite · Grounded citations & refusal UX",
    tldr: [
      "Built a grounded Q&A drawer accessible from Home, Case Studies, and Resume so hiring managers can query Blue's work with inline source citations.",
      "Designed explicit refusal and uncertainty states so the assistant never hallucinates NDA details or unverified metrics.",
      "Paired the UI with @blue/eval-harness—a 40-prompt Vitest suite measuring citation accuracy, refusal rate, and latency.",
    ],
    qaSections: [
      {
        question: "Why build an eval suite for a portfolio chatbot?",
        answer:
          "Most portfolio chatbots are ungrounded wrappers that hallucinate experience; pairing the assistant with a public 40-prompt eval harness proves rigor in AI safety, citations, and refusal UX.",
        details: [
          "Tests cover grounded factual recall, NDA refusal, adversarial prompt injection, and out-of-scope questions.",
          "Every response links directly to the source section in /llms-full.txt or the relevant case study.",
        ],
      },
      {
        question: "How does the UI handle uncertainty and refusals?",
        answer:
          "When a question falls outside verified portfolio facts or asks for NDA-protected client data, the assistant declines plainly and offers a direct link to /contact.",
        details: [
          "Avoids apologetic filler; states clearly what is and isn't in the grounded corpus.",
          "Rate-limited and BotID-guarded on /api/chat without ever blocking public content pages.",
        ],
      },
    ],
  },
  {
    slug: "signal-ui",
    number: "03",
    title: "Signal UI",
    subtitle: "Open-Source WCAG 2.2 AA Accessible AI Component Kit",
    summary:
      "Ten accessible React/TypeScript primitives for streaming AI interfaces—solving screen-reader token spam, keyboard-accessible citations, and reduced-motion loading states.",
    flagship: true,
    role: "Design Systems Designer & Engineer (Self-Initiated)",
    timeline: "[TODO: X weeks]",
    team: "Solo build + 5-user accessibility test",
    tools: ["React", "TypeScript", "Radix UI", "Tailwind CSS", "Playwright", "axe-core"],
    outcomeHighlight: "10 AI UI primitives · 0 critical/serious axe-core violations",
    tldr: [
      "Created 10 WCAG 2.2 AA primitives tailored to AI UX: StreamingMarkdown, CitationChip, ThinkingStatus, ApprovalGate, RefusalBanner, and more.",
      "Solved VoiceOver/NVDA streaming token spam by buffering aria-live='polite' announcements per sentence.",
      "Proven live inside bluecaban.com and Trellis Partner Hub.",
    ],
    qaSections: [
      {
        question: "What accessibility gap does Signal UI solve?",
        answer:
          "Standard streaming AI UIs flood screen readers with per-token announcements and trap keyboard focus inside citation popovers; Signal UI fixes both at the primitive level.",
        details: [
          "Buffered sentence-level live regions keep screen readers calm during token streaming.",
          "Every component ships with keyboard navigation, focus-visible rings, and prefers-reduced-motion fallbacks.",
        ],
      },
    ],
  },
  {
    slug: "kotoflow",
    number: "04",
    title: "KotoFlow",
    subtitle: "Voice-First Adaptive Japanese Study Companion + A/B Experiment",
    summary:
      "A voice-first Japanese learning PWA pairing adaptive drill pacing with a PostHog A/B onboarding experiment across real learners.",
    flagship: true,
    role: "Product Designer & Front-End Builder (Self-Initiated)",
    timeline: "[TODO: X weeks]",
    team: "Solo build + [TODO: 30–50 learner A/B test]",
    tools: ["Next.js", "TypeScript", "Web Speech / Voice UX", "PostHog"],
    outcomeHighlight: "Voice-first multimodal UX · PostHog A/B funnel experiment",
    tldr: [
      "Designed a low-friction voice-first Japanese study companion focused on spoken recall rather than passive flashcards.",
      "Instrumented a PostHog A/B test on onboarding personalization to measure activation and retention lift.",
      "Combined quantitative funnel data with 5 think-aloud learner sessions.",
    ],
    qaSections: [
      {
        question: "What hypothesis did the A/B experiment test?",
        answer:
          "Testing whether a 2-step adaptive goal check-in before the first voice drill improves Day-1 completion compared to jumping straight into a generic deck.",
        details: [
          "Tracked activation, drill completion, and return rate in PostHog.",
          "Verified lift numbers will be populated as [TODO: +X% activation] once the cohort wraps.",
        ],
      },
    ],
  },
  {
    slug: "zettle",
    number: "05",
    title: "Zettle (Kestrel Labs)",
    subtitle: "0→1 Internal AI 'Team Second Brain' (Synthetic Public Demo)",
    summary:
      "An internal RAG workspace turning scattered team updates into cited decision rollups with graceful LLM degradation—rebuilt with 100% synthetic Kestrel Labs fixtures.",
    flagship: true,
    role: "Product Designer & Prototyper",
    timeline: "[TODO: X weeks]",
    team: "Product Design & Engineering",
    tools: ["Next.js", "Vercel", "TypeScript", "RAG"],
    outcomeHighlight: "0→1 RAG systems thinking · Citation trust & graceful degradation",
    tldr: [
      "Designed a 0→1 internal knowledge tool that synthesizes weekly team signals into cited decision rollups.",
      "Built graceful fallback states when retrieval confidence is low or LLM endpoints are rate-limited.",
      "Public demo uses 100% synthetic Kestrel Labs team data with strict rate limiting and spend caps.",
    ],
    qaSections: [
      {
        question: "How does Zettle build trust in AI-synthesized team updates?",
        answer:
          "Every synthesized claim links directly to the underlying weekly signal note, and low-confidence queries fall back to transparent keyword search results instead of guessing.",
        details: [
          "Clear distinction between direct quotes, synthesized summaries, and open questions.",
          "Public demo runs on synthetic Kestrel Labs fixtures.",
        ],
      },
    ],
  },
  {
    slug: "guided-tours",
    number: "06",
    title: "Guided Tours (Anonymized Enterprise Platform)",
    subtitle: "Reusable Interactive Product Tour System",
    summary:
      "Anonymized enterprise web platform case study: designed a scalable interactive tour system shipped across 50+ products, lifting user engagement by 67%.",
    flagship: false,
    anonymized: true,
    role: "Product Designer",
    timeline: "[TODO: X months]",
    team: "PM, Engineering, Content Design",
    tools: ["Figma", "Design Systems", "Web Platform"],
    outcomeHighlight: "+67% engagement across 50+ products",
    tldr: [
      "Anonymized enterprise case study (zero client branding or proprietary data).",
      "Designed a modular, reusable tour architecture adopted across 50+ products.",
      "Drove a +67% lift in product engagement through close PM and engineering partnership.",
    ],
    qaSections: [
      {
        question: "How did the system scale across 50+ products?",
        answer:
          "By replacing bespoke one-off walkthroughs with a templated component architecture and clear authoring guardrails co-designed with PM and engineering.",
        details: [
          "Reduced per-product launch overhead while keeping interaction patterns consistent.",
          "Achieved +67% engagement lift across the portfolio.",
        ],
      },
    ],
  },
  {
    slug: "kintaro-go",
    number: "07",
    title: "Kintaro Go",
    subtitle: "Solo AI Go Coach with KataGo Move Grading & 10 Visual Themes",
    summary:
      "A self-initiated React/Canvas AI Go coaching app with KataGo-aware move grading, adaptive hints, and 10 switchable board themes.",
    flagship: false,
    role: "Designer & Developer (Self-Initiated)",
    timeline: "[TODO: X weeks]",
    team: "Solo build",
    tools: ["React", "TypeScript", "HTML5 Canvas", "KataGo"],
    outcomeHighlight: "10 switchable themes · Real-time Canvas board & AI grading",
    tldr: [
      "Built an interactive Go learning app from scratch using React and HTML5 Canvas.",
      "Paired KataGo move grading with approachable visual hints ('Shape Up!') for beginners.",
      "Crafted 10 distinct board themes—from classic wood to cyberpunk—without sacrificing board legibility.",
    ],
    qaSections: [
      {
        question: "How do you make engine-level Go feedback approachable?",
        answer:
          "Instead of dumping raw win-rate graphs, Kintaro translates KataGo evaluations into plain-language shape hints and visual board highlights.",
        details: [
          "Focuses on one actionable takeaway per move.",
          "Phase 2 adds adaptive drill testing with OGS players.",
        ],
      },
    ],
  },
  {
    slug: "digital-safety",
    number: "08",
    title: "Digital Safety Scorecard (Anonymized Enterprise IA)",
    subtitle: "Enterprise Technology Map and Risk Assessment",
    summary:
      "Anonymized enterprise information architecture case study simplifying a complex digital safety assessment and lifting survey completion by 30%.",
    flagship: false,
    anonymized: true,
    role: "Product Designer",
    timeline: "[TODO: X months]",
    team: "PM, Engineering, Domain Experts",
    tools: ["Figma", "Information Architecture", "Enterprise UX"],
    outcomeHighlight: "+30% survey completion",
    tldr: [
      "Anonymized enterprise case study (zero client branding or proprietary data).",
      "Restructured a dense multi-part assessment into progressive, scannable sections.",
      "Increased survey completion by +30%.",
    ],
    qaSections: [
      {
        question: "What UX changes drove the +30% completion lift?",
        answer:
          "Breaking a monolithic questionnaire into progressive, clearly scoped domains with immediate visual progress feedback reduced abandonment.",
        details: [
          "Eliminated redundant jargon and surfaced why each section mattered to the final scorecard.",
        ],
      },
    ],
  },
  {
    slug: "tarot",
    number: "",
    title: "TaroT",
    subtitle: "Generative AI Tarot App for iOS",
    summary: "A self-initiated iOS tarot app with generative AI readings, designed and built in React Native.",
    flagship: true,
    role: "Designer & Developer (Self-Initiated)",
    timeline: "[TODO: X weeks]",
    team: "Solo build",
    tools: ["Figma", "React Native", "TypeScript", "Prompt Engineering"],
    outcomeHighlight: "Self-initiated iOS app",
    tldr: ["Designed in Figma and built in React Native and TypeScript.", "Uses prompt engineering to shape generative tarot readings."],
    qaSections: [],
  },
  {
    slug: "ticket-to-entry",
    number: "",
    title: "Ticket To Entry",
    subtitle: "Enterprise Mobile Approvals (Anonymized)",
    summary: "A mobile approvals app used by more than 500 people worldwide, with automated escalation.",
    flagship: false,
    anonymized: true,
    role: "UX Developer",
    timeline: "[TODO: X months]",
    team: "[TODO: team]",
    tools: ["Power Apps", "Power Automate"],
    outcomeHighlight: "500+ users worldwide",
    tldr: ["Anonymized enterprise case study.", "Used by 500+ people worldwide.", "Escalation is fully automated."],
    qaSections: [],
  },
];

// Not built yet: listed as "In the works" and kept out of routes, llms.txt and the resume.
const PLANNED_SLUGS: string[] = [];
const ORDER = [
  "trellis-partner-hub",
  "portfolio-ai-evals",
  "signal-ui",
  "kotoflow",
  "tarot",
  "zettle",
  "guided-tours",
  "kintaro-go",
  "digital-safety",
  "ticket-to-entry",
];

export const CASE_STUDIES: CaseStudy[] = ORDER.flatMap((slug, i) => {
  const cs = ALL_CASE_STUDIES.find((c) => c.slug === slug);
  return cs ? [{ ...cs, number: String(i + 1).padStart(2, "0") }] : [];
});

export const PLANNED_PROJECTS = ALL_CASE_STUDIES.filter((c) => PLANNED_SLUGS.includes(c.slug));

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
