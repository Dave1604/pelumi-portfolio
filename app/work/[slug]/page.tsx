import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work, booking } from "@/lib/content";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { LenisProvider } from "@/components/lenis-provider";
import { Reveal, Rise } from "@/components/reveal";
import { ImageReveal } from "@/components/image-reveal";
import { CTAButton } from "@/components/cta";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = work.find((c) => c.id === slug);
  if (!study) return {};
  return {
    title: study.name,
    description: study.oneLiner,
    openGraph: { type: "article", title: study.name, description: study.oneLiner },
    twitter: {
      card: "summary_large_image",
      title: study.name,
      description: study.oneLiner,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const i = work.findIndex((c) => c.id === slug);
  if (i < 0) notFound();
  const study = work[i];
  const prev = work[(i - 1 + work.length) % work.length];
  const next = work[(i + 1) % work.length];
  const total = String(work.length).padStart(2, "0");
  const parts: [string, string][] = [
    ["Problem", study.problem],
    ["Process", study.process],
    ["Solution", study.solution],
    ["Outcome", study.outcome],
  ];

  return (
    <LenisProvider>
      <Nav />
      <main className="relative">
        <article className="px-6 pb-24 pt-28 md:px-10 md:pb-36 md:pt-36">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="flex items-center justify-between">
              <Link
                href="/#work"
                className="anchor-line font-mono text-xs uppercase tracking-[0.18em] text-soft hover:text-ink"
              >
                ← All work
              </Link>
              <span className="eyebrow">
                {study.index} / {total}
              </span>
            </div>

            <header className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="eyebrow text-ink">{study.kind}</span>
                  <span className="text-rule">/</span>
                  <span className="eyebrow">{study.year}</span>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-mute">
                  {study.role.join(" · ")}
                </p>
              </div>
              <div className="md:col-span-8">
                <Rise>
                  <h1 className="max-w-[16ch] text-balance font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.025em]">
                    {study.name}
                  </h1>
                </Rise>
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-soft md:text-xl">
                    {study.oneLiner}
                  </p>
                </Reveal>
              </div>
            </header>

            {study.image ? (
              <div className="mt-16 md:mt-20">
                <ImageReveal src={study.image.src} alt={study.image.alt} />
              </div>
            ) : null}

            <div className="mt-16 flex flex-col md:mt-24">
              {parts.map(([label, body], k) => (
                <section
                  key={label}
                  className={`grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-10 md:py-14 ${
                    k === parts.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="md:col-span-4">
                    <Rise>
                      <h2 className="font-serif text-2xl tracking-[-0.02em] md:text-3xl">
                        {label}
                      </h2>
                    </Rise>
                  </div>
                  <Reveal className="md:col-span-8" delay={0.1}>
                    <p className="max-w-[62ch] text-pretty text-base leading-relaxed text-soft md:text-lg">
                      {body}
                    </p>
                  </Reveal>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="eyebrow text-mute">Stack</span>
              {study.stack.map((s, k) => (
                <span key={s} className="flex items-center gap-3">
                  <span className="text-sm text-soft">{s}</span>
                  {k < study.stack.length - 1 ? (
                    <span className="text-rule">·</span>
                  ) : null}
                </span>
              ))}
              {study.links?.length ? (
                <span className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                  {study.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="anchor-line font-mono text-xs uppercase tracking-[0.18em] text-ink"
                    >
                      {l.label} →
                    </a>
                  ))}
                </span>
              ) : null}
            </div>
          </div>
        </article>

        <nav aria-label="More work" className="border-t border-rule px-6 md:px-10">
          <div className="mx-auto grid w-full max-w-[1400px] md:grid-cols-2">
            <Link
              href={`/work/${prev.id}`}
              className="group flex flex-col gap-3 border-b border-rule py-10 md:border-b-0 md:border-r md:py-14 md:pr-10"
            >
              <span className="eyebrow">← Previous</span>
              <span className="font-serif text-2xl tracking-[-0.02em] transition-colors duration-500 group-hover:text-accent md:text-3xl">
                {prev.name}
              </span>
            </Link>
            <Link
              href={`/work/${next.id}`}
              className="group flex flex-col gap-3 py-10 md:items-end md:py-14 md:pl-10 md:text-right"
            >
              <span className="eyebrow">Next →</span>
              <span className="font-serif text-2xl tracking-[-0.02em] transition-colors duration-500 group-hover:text-accent md:text-3xl">
                {next.name}
              </span>
            </Link>
          </div>
        </nav>

        <section className="border-t border-rule px-6 py-24 md:px-10 md:py-36">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <Rise>
              <p className="max-w-[18ch] text-balance font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1] tracking-[-0.025em]">
                Building something like this?
              </p>
            </Rise>
            <div className="flex flex-wrap items-center gap-3">
              <CTAButton href="/#contact">Work with me</CTAButton>
              {booking.available ? (
                <CTAButton href={booking.href} variant="ghost" external>
                  {booking.label}
                </CTAButton>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </LenisProvider>
  );
}
