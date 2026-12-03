"use client";

import Link from "next/link";
import { work, sections, type CaseStudy } from "@/lib/content";
import { SectionHeader } from "./section-header";
import { Reveal, Rise } from "./reveal";
import { ImageReveal } from "./image-reveal";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative border-t border-rule px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <SectionHeader {...sections.work} />

        <div className="mt-20 flex flex-col">
          {work.map((c, i) => (
            <Case key={c.id} study={c} isLast={i === work.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

// The home page is the index: image, name, one line, stack, and a way in.
// Problem, process, solution and outcome live on /work/[slug].
function Case({ study, isLast }: { study: CaseStudy; isLast: boolean }) {
  const href = `/work/${study.id}`;
  return (
    <article
      data-thread-scope
      className={`relative grid gap-8 border-t border-rule py-12 md:grid-cols-12 md:gap-10 md:py-20 ${
        isLast ? "border-b" : ""
      }`}
    >
      {/* The thread's node for this study. Absolute, so the sticky numeral
          column cannot move it. */}
      <span
        aria-hidden
        data-thread
        className="thread-node invisible absolute -left-[24px] top-[139px] size-2 rounded-full md:visible"
      />
      <div className="md:col-span-4">
        <Rise amount={0.6}>
          <div className="thread-ink font-serif text-[clamp(4.5rem,9vw,8rem)] leading-none">
            {study.index}
          </div>
        </Rise>
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="eyebrow text-ink">{study.kind}</span>
            <span className="text-rule">/</span>
            <span className="eyebrow">{study.year}</span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-mute">
            {study.role.join(" · ")}
          </p>
        </Reveal>
      </div>

      <div className="md:col-span-8">
        {study.image ? (
          <Link href={href} className="mb-12 block" aria-label={`Read the ${study.name} case study`}>
            <ImageReveal src={study.image.src} alt={study.image.alt} />
          </Link>
        ) : null}
        <Rise>
          <h3 className="text-balance font-serif text-3xl tracking-[-0.02em] sm:text-4xl md:text-5xl">
            <Link href={href} className="transition-colors duration-500 hover:text-accent">
              {study.name}
            </Link>
          </h3>
        </Rise>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-[52ch] text-pretty text-lg leading-relaxed text-soft">
            {study.oneLiner}
          </p>
          <Link
            href={href}
            className="group mt-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent transition-[gap] duration-500 ease-[var(--ease-out-expo)] hover:gap-5"
          >
            Read the case study
            <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-rule pt-5">
          <span className="eyebrow text-mute">Stack</span>
          {study.stack.map((s, i) => (
            <span key={s} className="flex items-center gap-3">
              <span className="text-sm text-soft">{s}</span>
              {i < study.stack.length - 1 ? (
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
  );
}
