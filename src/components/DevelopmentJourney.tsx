"use client";

import { useTranslate } from "@/locales/use-locales";

type Phase = { title: string; description: string };

export default function DevelopmentJourney() {
  const { t } = useTranslate();
  const phases = t("journey.phases", { returnObjects: true }) as Phase[];

  return (
    <section
      aria-labelledby="journey-title"
      className="max-w-7xl mx-auto px-4 sm:px-8 pt-20 lg:pt-28"
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {t("journey.eyebrow")}
          </p>
          <h2
            id="journey-title"
            className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink"
          >
            {t("journey.title")}
          </h2>
        </div>
        <p className="text-base leading-relaxed text-slate-600">
          {t("journey.intro")}
        </p>
      </div>

      <ol className="mt-10 grid border-y border-slate-300/80 md:grid-cols-3 md:divide-x md:divide-slate-300/80">
        {phases.map((phase, i) => (
          <li
            key={phase.title}
            className="py-7 md:px-8 md:first:pl-0 md:last:pr-0 border-t border-slate-300/80 first:border-t-0 md:border-t-0"
          >
            <span className="font-serif text-2xl font-medium text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-lg font-medium text-ink">{phase.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {phase.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
