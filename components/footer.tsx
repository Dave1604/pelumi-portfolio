import { identity } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-rule px-6 py-10 md:px-10 md:py-12">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
        <p className="max-w-[44ch] text-pretty text-sm leading-relaxed text-soft">
          Designed and built by {identity.name}. Set in Instrument Serif and
          Geist, built with Next.js.
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">
          © {year} · No cookies, no tracking
        </p>
      </div>
    </footer>
  );
}
