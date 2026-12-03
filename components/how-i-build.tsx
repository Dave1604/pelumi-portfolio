"use client";

import { principles, sections } from "@/lib/content";
import { SectionHeader } from "./section-header";
import { Reveal, Rise } from "./reveal";

export function HowIBuild() {
  return (
    <section
      id="build"
      className="relative border-t border-rule px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <SectionHeader {...sections.build} />

        <ol className="mt-20 flex flex-col">
          {principles.map((p, i) => (
            <li
              key={p.title}
              data-thread-scope
              className={`relative grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-10 md:py-14 ${
                i === principles.length - 1 ? "border-b" : ""
              }`}
            >
              <span
                aria-hidden
                data-thread
                className="thread-step invisible absolute -left-[34px] top-[60px] flex size-7 items-center justify-center rounded-full font-mono text-[10px] md:visible"
              >
                {p.number}
              </span>
              <div className="md:col-span-5">
                <Rise>
                  <h3 className="text-balance font-serif text-3xl tracking-[-0.02em] md:text-4xl">
                    {p.title}
                  </h3>
                </Rise>
              </div>
              <Reveal className="md:col-span-7" delay={0.1}>
                <p className="max-w-[58ch] text-pretty text-base leading-relaxed text-soft md:text-lg">
                  {p.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
