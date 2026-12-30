import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared link-preview card: big display title, optional line beneath, optional artwork. */
export async function renderShareImage({
  title,
  line,
  dark = false,
  imageDataUri,
}: {
  title: string;
  line: string;
  dark?: boolean;
  imageDataUri?: string;
}) {
  const [display, body] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/Antonio-Bold.ttf")),
    readFile(join(process.cwd(), "src/assets/Inter-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: dark ? "#111312" : "#1e4d3b",
          color: "#f6f5f0",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: imageDataUri ? 560 : 1072,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Antonio",
              fontSize: title.length > 34 ? 92 : 128,
              lineHeight: 1.08,
              textTransform: "uppercase",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 30, lineHeight: 1.4 }}>
            <div style={{ display: "flex" }}>{line}</div>
            <div style={{ display: "flex" }}>{`${SITE.name}, ${SITE.title}`}</div>
          </div>
        </div>
        {imageDataUri ? (
          <img src={imageDataUri} alt="" width={440} height={502} style={{ objectFit: "contain" }} />
        ) : null}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Antonio", data: display, weight: 700 },
        { name: "Inter", data: body, weight: 500 },
      ],
    }
  );
}
