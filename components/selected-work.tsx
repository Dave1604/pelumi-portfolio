"use client";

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

function Case({ study, isLast }: { study: CaseStudy; isLast: boolean }) {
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
      <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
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
          <div className="mb-12">
            <ImageReveal src={study.image.src} alt={study.image.alt} />
          </div>
        ) : null}
        <Rise>
          <h3 className="text-balance font-serif text-3xl tracking-[-0.02em] sm:text-4xl md:text-5xl">
            {study.name}
          </h3>
        </Rise>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-[52ch] text-pretty text-lg leading-relaxed text-soft">
            {study.oneLiner}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <Block label="Problem" body={study.problem} />
          <Block label="Process" body={study.process} />
          <Block label="Solution" body={study.solution} />
          <Block label="Outcome" body={study.outcome} />
        </div>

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

function Block({ label, body }: { label: string; body: string }) {
  return (
    <Reveal>
      <div className="flex flex-col gap-3">
        <span className="eyebrow">{label}</span>
        <p className="text-pretty text-[15px] leading-relaxed text-ink/85">
          {body}
        </p>
      </div>
    </Reveal>
  );
}
