// Shared by every social card: the brand tokens (mirroring app/globals.css)
// and the display face, fetched once at build time.

export const OG = {
  bg: "#0a0a0b",
  ink: "#f3f1ec",
  mute: "#7e7d77",
  cream: "#e8e1d2",
  accent: "#ff5c2c",
  rule: "#1c1c20",
  size: { width: 1200, height: 630 },
} as const;

export async function instrumentSerif(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(
      "https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf",
    );
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}
