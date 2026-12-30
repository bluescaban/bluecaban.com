/**
 * Builds the downloadable resumes from src/lib/resume-data.ts, the same
 * content /resume renders. Run after editing it: npm run build:resume
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import {
  AlignmentType,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
} from "docx";
import { EDUCATION, EXPERIENCE, RESUME_FILES, RESUME_SUMMARY, SKILLS } from "../src/lib/resume-data";
import { SITE } from "../src/lib/site";

const OUT = "public";
const FONT = "Arial";
const GREEN = "1E4D3B";

/** Details that must never reach a public resume file. */
const FORBIDDEN = /microsoft|bellevue|redmond|partner center|\b(?:2009|2013)\b|UX\/UI Designer/i;

const text = JSON.stringify([RESUME_SUMMARY, EXPERIENCE, SKILLS, EDUCATION, SITE]);
const hit = text.match(FORBIDDEN);
if (hit) throw new Error(`Resume content contains "${hit[0]}", which must stay off public files.`);

const links = [
  { label: SITE.email, href: `mailto:${SITE.email}` },
  { label: "bluecaban.com", href: SITE.url },
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "GitHub", href: SITE.github },
];

async function buildDocx() {
  const section = (label: string) =>
    new Paragraph({ text: label, heading: HeadingLevel.HEADING_1, keepNext: true });
  const bullet = (value: string) =>
    new Paragraph({ text: value, numbering: { reference: "bullets", level: 0 }, spacing: { after: 40 } });

  const doc = new Document({
    creator: SITE.name,
    title: `${SITE.name} Resume`,
    styles: {
      default: {
        document: { run: { font: FONT, size: 20 }, paragraph: { spacing: { after: 80 } } },
        title: { run: { font: FONT, size: 40, bold: true, color: "000000" }, paragraph: { spacing: { after: 40 } } },
        heading1: {
          run: { font: FONT, size: 24, bold: true, color: GREEN },
          paragraph: { spacing: { before: 200, after: 80 } },
        },
        heading2: {
          run: { font: FONT, size: 21, bold: true, color: "000000" },
          paragraph: { spacing: { before: 120, after: 40 } },
        },
        heading3: {
          run: { font: FONT, size: 20, bold: true, color: "000000" },
          paragraph: { spacing: { before: 80, after: 40 } },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "•",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 220 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 900, bottom: 900, left: 1000, right: 1000 },
          },
        },
        children: [
          new Paragraph({ text: SITE.name, heading: HeadingLevel.TITLE }),
          new Paragraph({ children: [new TextRun({ text: `${SITE.title} | ${SITE.location}`, bold: true })] }),
          new Paragraph({
            children: links.flatMap((l, i) => [
              ...(i ? [new TextRun(" | ")] : []),
              new ExternalHyperlink({
                link: l.href,
                children: [new TextRun({ text: l.label, style: "Hyperlink" })],
              }),
            ]),
          }),
          section("Summary"),
          new Paragraph(RESUME_SUMMARY),
          section("Experience"),
          ...EXPERIENCE.flatMap((job) => [
            new Paragraph({
              heading: HeadingLevel.HEADING_2,
              keepNext: true,
              tabStops: [{ type: TabStopType.RIGHT, position: 10240 }],
              children: [new TextRun(`${job.role}, ${job.company}`), new TextRun(`\t${job.dates}`)],
            }),
            new Paragraph(job.summary),
            ...job.highlights.flatMap((block) => [
              new Paragraph({ text: block.heading, heading: HeadingLevel.HEADING_3, keepNext: true }),
              ...block.bullets.map(bullet),
            ]),
          ]),
          section("Skills"),
          ...SKILLS.map(
            (g) =>
              new Paragraph({
                children: [new TextRun({ text: `${g.label}: `, bold: true }), new TextRun(g.items)],
              })
          ),
          section("Education"),
          ...EDUCATION.map(
            (e) =>
              new Paragraph({
                children: [new TextRun({ text: e.name, bold: true }), new TextRun(`, ${e.detail}`)],
              })
          ),
        ],
      },
    ],
  });
  writeFileSync(`${OUT}${RESUME_FILES.docx}`, await Packer.toBuffer(doc));
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function buildPdf() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(SITE.name)} Resume</title><style>
    body{font:10pt/1.38 Arial,sans-serif;color:#000;margin:0}
    h1{font-size:20pt;margin:0} h2{font-size:12pt;color:#${GREEN};margin:12pt 0 3pt}
    h3{font-size:10.5pt;margin:8pt 0 2pt} h4{font-size:10pt;margin:6pt 0 2pt}
    h2,h3,h4{break-after:avoid} p{margin:0 0 4pt} ul{margin:0;padding-left:14pt} li{margin:0 0 2pt;break-inside:avoid}
    a{color:#${GREEN}}
  </style></head><body>
    <h1>${esc(SITE.name)}</h1>
    <p><strong>${esc(SITE.title)} | ${esc(SITE.location)}</strong></p>
    <p>${links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(" | ")}</p>
    <h2>Summary</h2><p>${esc(RESUME_SUMMARY)}</p>
    <h2>Experience</h2>
    ${EXPERIENCE.map(
      (job) => `<h3>${esc(job.role)}, ${esc(job.company)} | ${esc(job.dates)}</h3>
      <p>${esc(job.summary)}</p>
      ${job.highlights
        .map((b) => `<h4>${esc(b.heading)}</h4><ul>${b.bullets.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`)
        .join("")}`
    ).join("")}
    <h2>Skills</h2>${SKILLS.map((g) => `<p><strong>${esc(g.label)}:</strong> ${esc(g.items)}</p>`).join("")}
    <h2>Education</h2>${EDUCATION.map((e) => `<p><strong>${esc(e.name)}</strong>, ${esc(e.detail)}</p>`).join("")}
  </body></html>`;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  await page.pdf({
    path: `${OUT}${RESUME_FILES.pdf}`,
    format: "Letter",
    margin: { top: "0.6in", bottom: "0.6in", left: "0.7in", right: "0.7in" },
    tagged: true,
  });
  // For visual review only; test-results is not committed.
  mkdirSync("test-results/shots", { recursive: true });
  await page.setViewportSize({ width: 720, height: 1000 });
  await page.screenshot({ path: "test-results/shots/resume.png", fullPage: true });
  await browser.close();
}

async function main() {
  mkdirSync(`${OUT}/resume`, { recursive: true });
  await buildDocx();
  await buildPdf();
  console.log(`Built ${RESUME_FILES.docx} and ${RESUME_FILES.pdf}`);
}

void main();
