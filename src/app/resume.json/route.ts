import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/work-data";

export const dynamic = "force-static";

// Bias-hygienic JSON Resume synced with Blue_Caban_Resume_2027.docx:
// skills, outcomes, and evidence only; no photo, age-revealing graduation dates, or street address beyond Seattle, WA.
export function GET() {
  const resume = {
    $schema:
      "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: SITE.name,
      label: SITE.title,
      email: SITE.email,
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
    work: [
      {
        name: "Valorem Reply",
        position: "UX Designer 3 — AI-First Rapid Prototyping",
        startDate: "2025-01",
        summary:
          "Lead product design and coded rapid prototyping for enterprise B2B commerce and risk/safety platforms.",
        highlights: [
          "Redesigned an enterprise B2B partner commerce platform from system architecture to a connected, coded prototype (reseller flows, AI recommendations, estimate/quote/purchase).",
          "Established coded rapid prototyping in Cursor, GitHub, and Claude as the team standard and contributed front-end code to the live prototype.",
          "Won the 2025 Valorem Giant Tech Innovation Award for delivering a complex proof of concept on an accelerated schedule.",
          "Co-led the company-wide Prototype Playbook initiative and ran the Reply XChange 2026 Rapid Prototyping workshop in Chicago.",
          "Led UX design and prototyping for an enterprise Risk & Safety Data Visualization platform (Technology Map and Digital Scorecard).",
        ],
      },
      {
        name: "Spur Reply",
        position: "UX Developer",
        startDate: "2021-09",
        endDate: "2024-12",
        summary:
          "End-to-end UX/UI design and production front-end engineering across enterprise web platforms, mobile approval apps, and internal generative AI tooling.",
        highlights: [
          "Designed and developed a 50+ product showcase web platform (Guided Tours) in React, Redux, Next.js, TypeScript, and Tailwind CSS, lifting engagement +67% and conversion +14%.",
          "Led design and development of an automated mobile approval workflow app serving 500+ enterprise leaders worldwide.",
          "Built a Persona-Driven Generative AI Chatbot replacing the internal resource portal (React, Next.js, Node.js, LangChain).",
        ],
      },
    ],
    awards: [
      {
        title: "2025 Valorem Giant Tech Innovation Award",
        awarder: "Valorem Reply",
        date: "2025",
      },
    ],
    skills: [
      {
        name: "Design",
        keywords: [
          "Product Design",
          "UX Design",
          "UI Design",
          "Interaction Design",
          "Rapid Prototyping",
          "User Research",
          "Motion Graphics",
          "Mobile Design",
          "Design Systems",
          "WCAG 2.2 AA",
        ],
      },
      {
        name: "AI & Design Tools",
        keywords: [
          "Cursor",
          "Claude",
          "GitHub",
          "Vercel",
          "ElevenLabs",
          "Figma",
          "After Effects",
          "Photoshop",
          "Illustrator",
          "Adobe Analytics",
          "Power BI",
          "Blender",
        ],
      },
      {
        name: "Front-End Development",
        keywords: [
          "JavaScript",
          "TypeScript",
          "React",
          "React Native",
          "Next.js",
          "Node.js",
          "LangChain",
          "Git",
          "HTML",
          "CSS",
          "Tailwind CSS",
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
