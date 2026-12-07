"use client";

import { useTranslate } from "@/locales/use-locales";

type Phase = { title: string; description: string };

export default function DevelopmentJourney() {
  const { t } = useTranslate();
  const phases = t("journey.phases", { returnObjects: true }) as Phase[];

  return (
    <section aria-labelledby="journey-title" className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 lg:pt-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-300">
          {t("journey.eyebrow")}
        </p>
        <h2 id="journey-title" className="mt-3 text-3xl sm:text-4xl font-medium text-white">
          {t("journey.title")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          {t("journey.intro")}
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {phases.map((phase) => (
          <article key={phase.title} className="card p-6">
            <h3 className="text-xl font-medium text-white">{phase.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{phase.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
