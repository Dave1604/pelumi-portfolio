import { ImageResponse } from "next/og";
import { work } from "@/lib/content";
import { SITE_LABEL } from "@/lib/site";
import { OG, instrumentSerif } from "@/lib/og";

export const alt = "Case study by Pelumi Adewara";
export const size = OG.size;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = work.find((c) => c.id === slug);
  const serif = await instrumentSerif();
  const display = serif ? "Instrument Serif" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG.bg,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: OG.mute,
          }}
        >
          <span>Case study {study?.index}</span>
          <span>
            {study?.kind} · {study?.year}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontFamily: display,
              fontSize: study && study.name.length > 34 ? 88 : 108,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: OG.ink,
              maxWidth: 1040,
            }}
          >
            {study?.name}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: OG.cream,
              maxWidth: 940,
            }}
          >
            {study?.oneLiner}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${OG.rule}`,
            paddingTop: 28,
            fontSize: 22,
            color: OG.mute,
          }}
        >
          <span>
            <span style={{ color: OG.accent }}>Pelumi Adewara</span>
            &nbsp;· Product engineer
          </span>
          <span>{SITE_LABEL}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: serif
        ? [{ name: "Instrument Serif", data: serif, style: "normal", weight: 400 }]
        : [],
    },
  );
}
