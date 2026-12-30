import { OG_SIZE, renderShareImage } from "@/lib/og";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/work-data";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Case study by Blue Caban";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  return renderShareImage({
    title: (cs?.title ?? "Case study").replace(/ \(.*\)$/, ""),
    line: (cs?.subtitle ?? "").replace(/ \(.*\)$/, ""),
  });
}
