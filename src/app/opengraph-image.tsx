import { OG_SIZE, renderShareImage } from "@/lib/og";
import { SITE } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `${SITE.name}, ${SITE.title}`;

export default function Image() {
  return renderShareImage({
    title: "I turn rough AI ideas into working software",
    line: SITE.location,
  });
}
