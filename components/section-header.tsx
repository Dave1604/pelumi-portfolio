import { cn } from "@/lib/utils";
import { Rise } from "./reveal";

export function SectionHeader({
  eyebrow,
  title,
  lede,
  className,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:gap-10", className)}>
      <div className="md:col-span-4">
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="md:col-span-8">
        <Rise>
          <h2 className="max-w-[16ch] text-balance font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.025em]">
            {title}
          </h2>
        </Rise>
        {lede ? (
          <p className="mt-6 max-w-[52ch] text-pretty text-base leading-relaxed text-soft md:text-lg">
            {lede}
          </p>
        ) : null}
      </div>
    </div>
  );
}
