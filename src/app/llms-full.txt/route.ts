import { NextResponse } from "next/server";
import { ART_MEDIUMS } from "@/lib/art-data";
import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/work-data";

export const dynamic = "force-static";

export function GET() {
  const sections: string[] = [
    `# ${SITE.name} — ${SITE.title}`,
    `Location: ${SITE.location}`,
    `Website: ${SITE.url}`,
    `LinkedIn: ${SITE.linkedin}`,
    `GitHub: ${SITE.github}`,
    "",
    "## Summary",
    SITE.positioning,
    SITE.experienceSummary,
    SITE.availability,
    "",
    "## Case Studies",
  ];

  for (const cs of CASE_STUDIES) {
    sections.push(
      `### ${cs.number}. ${cs.title}`,
      `URL: ${SITE.url}/work/${cs.slug}`,
      `Role: ${cs.role}`,
      `Outcome: ${cs.outcomeHighlight}`,
      `Summary: ${cs.summary}`,
      "TL;DR:",
      ...cs.tldr.map((b) => `- ${b}`),
      ...cs.qaSections.flatMap((qa) => [
        `Q: ${qa.question}`,
        `A: ${qa.answer}`,
      ]),
      ""
    );
  }

  sections.push(`## Fine Art Practice (${ART_MEDIUMS.length} Mediums)`);
  for (const m of ART_MEDIUMS) {
    sections.push(
      `- ${m.label} (${SITE.url}/art/${m.slug}): ${m.description}`
    );
  }

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
