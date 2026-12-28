import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Clean single-column ATS-safe resume for ${SITE.name}, ${SITE.title} in ${SITE.location}.`,
  alternates: { canonical: `${SITE.url}/resume` },
};

const EXPERIENCE = [
  {
    role: "UX Designer 3 — AI-First Rapid Prototyping",
    company: "Valorem Reply",
    dates: "01/2025 – Present",
    summary:
      "Lead product design and coded rapid prototyping for enterprise B2B commerce and risk/safety platforms across cross-functional product and engineering teams.",
    highlights: [
      {
        heading: "B2B Partner Commerce Platform (Coded Prototype)",
        bullets: [
          "Redesigned an enterprise partner commerce platform from system architecture, user flows, and personas through to a connected, coded prototype covering reseller experiences, goal tracking, AI recommendations, and estimate, quote, and purchase flows.",
          "Moved the team from static Figma mockups to working prototypes built in Cursor and GitHub—now the team standard—with Claude for AI-assisted design; contributed front-end code directly to the live prototype.",
          "Produced demo videos with Adobe After Effects, Claude, and ElevenLabs and presented designs to executive stakeholders.",
          "Won the 2025 Valorem Giant Tech Innovation Award for delivering a complex proof of concept on an accelerated schedule, unlocking follow-on contract momentum.",
        ],
      },
      {
        heading: "AI Enablement & Rapid Prototyping Practice",
        bullets: [
          "Co-led a Prototype Playbook initiative on a leadership team, defining a reusable company framework for AI-native rapid prototyping.",
          "Ran an in-person Rapid Prototyping workshop at Reply XChange 2026 in Chicago plus internal workshops on Cursor, GitHub, Claude, ElevenLabs, and Vercel.",
        ],
      },
      {
        heading: "Risk & Safety Data Visualization",
        bullets: [
          "Led UX design and prototyping for the Technology Map (visualizing risks, technologies, products, and harms) and the Digital Scorecard (scoring methodology and UI components evaluating product safety and risk).",
        ],
      },
    ],
  },
  {
    role: "UX Developer",
    company: "Spur Reply",
    dates: "09/2021 – 12/2024",
    summary:
      "End-to-end UX/UI design and production front-end engineering across enterprise web platforms, mobile approval apps, and internal generative AI tooling.",
    highlights: [
      {
        heading: "Product Showcase Web Platform (Guided Tours)",
        bullets: [
          "Designed and developed a web presentation platform spanning 50+ products and services, increasing user engagement by 67% and conversion by 14%.",
          "Owned UX/UI design in Figma and front-end development in React, Redux, Next.js, TypeScript, Tailwind CSS, and Azure; informed iterations via Adobe Analytics and Power BI.",
        ],
      },
      {
        heading: "Approval Workflow Mobile App (Ticket to Entry)",
        bullets: [
          "Led design and development of a mobile app that fully automated a business decision approval workflow serving 500+ enterprise leaders worldwide (Figma, After Effects, Power Automate, Power Apps).",
        ],
      },
      {
        heading: "Persona-Driven Generative AI Chatbot (Internal)",
        bullets: [
          "Designed and engineered a Persona-Driven Generative AI Chatbot to replace the internal resource portal using React, Next.js, Node.js, and LangChain.",
        ],
      },
      {
        heading: "Enterprise Collaboration Product UI",
        bullets: [
          "Delivered workflow UI improvements, wireframes, and interactive prototypes for enterprise collaboration apps and workflows.",
        ],
      },
    ],
  },
];

const SKILLS = [
  {
    label: "Design",
    items:
      "Product Design, UX Design, UI Design, Interaction Design, AI-First Rapid Prototyping, User Research, Motion Graphics, Mobile Design, Design Systems, WCAG 2.2 AA",
  },
  {
    label: "AI & Design Tools",
    items:
      "Cursor, Claude, GitHub, Vercel, ElevenLabs, Figma, After Effects, Photoshop, Illustrator, Adobe Analytics, Power BI, Blender",
  },
  {
    label: "Front-End Development",
    items:
      "TypeScript, JavaScript, React, React Native, Next.js, Node.js, LangChain, Tailwind CSS, HTML, CSS, Git",
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header
        className="flex flex-wrap items-start justify-between gap-4 border-b pb-6"
        style={{ borderColor: "var(--ink)" }}
      >
        <div>
          <h1 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
            {SITE.name}
          </h1>
          <p className="mt-1 text-base font-medium" style={{ color: "var(--accent)" }}>
            {SITE.title} · {SITE.location}
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
            <a href={`mailto:${SITE.email}`} className="underline">
              {SITE.email}
            </a>{" "}
            ·{" "}
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              LinkedIn
            </a>{" "}
            ·{" "}
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a href="/resume.json" className="underline">
              JSON Resume
            </a>
          </p>
        </div>

        <a
          href="/resume/Blue_Caban_Resume_2027.docx"
          download
          className="font-mono-tabular px-4 py-2 text-xs font-medium text-white transition-transform active:scale-98 print:hidden"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Download .DOCX
        </a>
      </header>

      <section className="mt-8">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
          {SITE.positioning} {SITE.experienceSummary}
        </p>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Experience
        </h2>
        <div className="mt-4 space-y-10">
          {EXPERIENCE.map((job) => (
            <div key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
                  {job.role} · {job.company}
                </h3>
                <span className="font-mono-tabular text-xs" style={{ color: "var(--muted)" }}>
                  {job.dates}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {job.summary}
              </p>

              <div className="mt-4 space-y-4">
                {job.highlights.map((block) => (
                  <div key={block.heading}>
                    <h4 className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {block.heading}
                    </h4>
                    <ul
                      className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed"
                      style={{ color: "var(--muted)" }}
                    >
                      {block.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Skills
        </h2>
        <dl className="mt-3 space-y-2 text-sm">
          {SKILLS.map((group) => (
            <div key={group.label}>
              <dt className="inline font-semibold" style={{ color: "var(--ink)" }}>
                {group.label}:{" "}
              </dt>
              <dd className="inline" style={{ color: "var(--muted)" }}>
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Education &amp; Residencies
        </h2>
        <ul className="mt-2 space-y-1 text-sm" style={{ color: "var(--ink)" }}>
          <li>
            <strong>Bachelor of Fine Arts (Photography)</strong> — SUNY Purchase College (graphic
            design, painting, printmaking, art history)
          </li>
          <li>
            <strong>Artist in Residence</strong> — Yale Norfolk School of Art
          </li>
        </ul>
      </section>
    </div>
  );
}
