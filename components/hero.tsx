"use client";

import { identity, currently, resume, availability } from "@/lib/content";
import { LocalTime } from "./local-time";
import { CTAButton } from "./cta";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pt-28 md:px-10 md:pt-32">
        <div className="hero-down flex items-center justify-between">
          <span className="eyebrow">{identity.role}</span>
          <span className="eyebrow hidden sm:inline">Lagos, working worldwide</span>
        </div>

        <div className="flex flex-1 items-center py-16">
          <h1 className="max-w-[18ch] font-serif text-[14vw] leading-[0.95] tracking-[-0.035em] sm:text-[12vw] md:text-[8.5vw] lg:text-[7.2rem] xl:text-[8rem]">
            {/* The space lives between the spans: inside an inline-block a
                trailing space collapses and the words run together. */}
            {identity.thesis.map((token, i) => (
              <span key={i}>
                <span
                  className={`hero-rise inline-block ${
                    token.weight === "italic" ? "italic text-accent" : "text-ink"
                  }`}
                  style={{ animationDelay: `${(0.15 + i * 0.06).toFixed(3)}s` }}
                >
                  {token.word}
                </span>
                {i < identity.thesis.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
        </div>

        <div
          className="hero-fade grid grid-cols-1 gap-6 border-t border-rule pt-6 md:grid-cols-12 md:gap-10"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="md:col-span-5">
            <p className="text-pretty text-base leading-relaxed text-soft md:text-lg">
              {identity.intro}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CTAButton href="#contact">Work with me</CTAButton>
              <CTAButton href="#work" variant="ghost">
                See the work
              </CTAButton>
              {resume.available ? (
                <CTAButton href={resume.href} variant="ghost" external>
                  {resume.label}
                </CTAButton>
              ) : null}
            </div>
          </div>

          <dl className="md:col-span-7 grid grid-cols-2 gap-x-6 gap-y-5 text-sm sm:grid-cols-4">
            <Meta label="Currently" value={currently.workingOn} />
            <Meta label="Status" value={currently.status} />
            <Meta label="Education" value={currently.studying} />
            <Meta
              label="Local time"
              value={
                <LocalTime timezone={currently.timezone} city={currently.city} />
              }
            />
          </dl>
        </div>

        {/* The two questions a remote recruiter asks before reading anything
            else. Answering them here costs one line and removes the objection
            that closes the tab. */}
        <div
          className="hero-fade flex flex-col gap-2 border-t border-rule pb-10 pt-5 md:flex-row md:items-baseline md:gap-8 md:pb-14"
          style={{ animationDelay: "0.95s" }}
        >
          <span data-thread="start" className="eyebrow shrink-0 text-ink">
            Working with me
          </span>
          <p className="text-pretty text-sm leading-relaxed text-soft">
            {availability.setup}{" "}
            <span className="text-mute">{availability.hours}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="eyebrow">{label}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
