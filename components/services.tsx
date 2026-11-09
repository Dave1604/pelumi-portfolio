"use client";

import { services, booking, sections } from "@/lib/content";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";
import { CTAButton } from "./cta";

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-rule px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <SectionHeader {...sections.services} />

        <div className="mt-20 flex flex-col border-t border-rule">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.04}
              className="group grid gap-5 border-b border-rule py-9 md:grid-cols-12 md:gap-10 md:py-11"
            >
              <div className="md:col-span-5">
                <h3 className="text-balance font-serif text-2xl tracking-[-0.02em] transition-colors duration-500 group-hover:text-accent md:text-3xl">
                  {s.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="max-w-[48ch] text-pretty text-[15px] leading-relaxed text-soft md:text-base">
                  {s.body}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <p className="text-sm leading-snug text-mute">{s.audience}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[42ch] text-balance font-serif text-2xl leading-snug tracking-[-0.015em] text-ink md:text-3xl">
              Building something? Start with a free 30-minute call.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {booking.available ? (
                <>
                  <CTAButton href={booking.href} external>
                    {booking.label}
                  </CTAButton>
                  <CTAButton href="#contact" variant="ghost">
                    Send a message
                  </CTAButton>
                </>
              ) : (
                <>
                  <CTAButton href="#contact">Work with me</CTAButton>
                  <CTAButton href="#work" variant="ghost">
                    See the work
                  </CTAButton>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
