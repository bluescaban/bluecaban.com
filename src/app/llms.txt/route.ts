import { NextResponse } from "next/server";
import { ART_MEDIUMS } from "@/lib/art-data";
import { RESUME_FILES } from "@/lib/resume-data";
import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/work-data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name} — ${SITE.title} (${SITE.location})`,
    "",
    `> ${SITE.positioning}`,
    "",
    `- Canonical: ${SITE.url}`,
    `- Location: ${SITE.location}`,
    `- Role focus: ${SITE.availability}`,
    `- LinkedIn: ${SITE.linkedin}`,
    `- GitHub: ${SITE.github}`,
    "",
    "## Section 1: Product Design & AI Engineering",
    "",
    `- [Home](${SITE.url}/): Product design portfolio and flagship case studies`,
    `- [Resume](${SITE.url}/resume): Clean single-column ATS-safe HTML resume`,
    `- [Resume PDF](${SITE.url}${RESUME_FILES.pdf}): US Letter, single column`,
    `- [JSON Resume](${SITE.url}/resume.json): Machine-readable JSON Resume`,
    `- [About](${SITE.url}/about): Background, experience, and product-company focus`,
    `- [Notes](${SITE.url}/notes): Essays on AI UX, evals, and accessible interfaces`,
    `- [Contact](${SITE.url}/contact): Intent-based contact (Hiring, Art/Print, General)`,
    `- [For AI & Recruiters](${SITE.url}/for-ai): Transparent proof page and FAQ`,
    `- [Privacy & Analytics](${SITE.url}/privacy): Cookieless analytics and bot-classification disclosure`,
    "",
    "### Case Studies",
    ...CASE_STUDIES.map(
      (cs) => `- [${cs.title}](${SITE.url}/work/${cs.slug}): ${cs.summary}`
    ),
    "",
    `## Section 2: Fine Art Practice (${ART_MEDIUMS.length} Mediums)`,
    "",
    `- [Fine Art Overview](${SITE.url}/art): ${ART_MEDIUMS.length} bodies of work`,
    ...ART_MEDIUMS.map(
      (m) => `- [${m.label}](${SITE.url}/art/${m.slug}): ${m.description}`
    ),
    "",
    "## Full Context",
    `- [llms-full.txt](${SITE.url}/llms-full.txt): Complete plain-text portfolio context`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
