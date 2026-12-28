import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/work-data";

export const dynamic = "force-static";

// Bias-hygienic JSON Resume: skills, outcomes, and evidence only; no photo, age-revealing dates, or street address beyond Seattle, WA.
export function GET() {
  const resume = {
    $schema:
      "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: SITE.name,
      label: SITE.title,
      url: SITE.url,
      summary: `${SITE.positioning} ${SITE.experienceSummary}`,
      location: {
        city: "Seattle",
        region: "WA",
        countryCode: "US",
      },
      profiles: [
        { network: "LinkedIn", url: SITE.linkedin },
        { network: "GitHub", url: SITE.github },
      ],
    },
    skills: [
      {
        name: "AI Product Design & UX",
        keywords: [
          "Agentic Workflows",
          "Human-in-the-Loop (HITL) Approval",
          "RAG & Citation UX",
          "AI Evals & Refusal States",
          "Voice & Multimodal UX",
        ],
      },
      {
        name: "Front-End & Prototyping",
        keywords: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Cursor",
          "Design Systems",
          "WCAG 2.2 AA",
        ],
      },
      {
        name: "Research & Experimentation",
        keywords: [
          "Usability Testing",
          "PostHog A/B Experimentation",
          "Information Architecture",
          "Accessibility Auditing (axe-core)",
        ],
      },
    ],
    projects: CASE_STUDIES.map((cs) => ({
      name: cs.title,
      description: cs.summary,
      highlights: [cs.outcomeHighlight, ...cs.tldr],
      url: `${SITE.url}/work/${cs.slug}`,
      roles: [cs.role],
    })),
    education: [
      {
        institution: "SUNY Purchase College",
        area: "Photography",
        studyType: "BFA",
      },
      {
        institution: "Yale Norfolk School of Art",
        area: "Fine Art Residency",
        studyType: "Residency",
      },
    ],
  };

  return NextResponse.json(resume, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
