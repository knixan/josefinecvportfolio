"use client";

import Image from "next/image";
import { useTranslate } from "@/locales/use-locales";

type Phase = { title: string; description: string };

// En glasikon per fas, i samma ordning som journey.phases
const PHASE_ICONS = ["/image/ide.webp", "/image/kod.webp", "/image/deploy.webp"];

export default function DevelopmentJourney() {
  const { t } = useTranslate();
  const phases = t("journey.phases", { returnObjects: true }) as Phase[];

  return (
    <section
      aria-labelledby="journey-title"
      className="relative mt-20 lg:mt-28 overflow-hidden bg-[linear-gradient(100deg,#f7f6fb_0%,#efecfb_45%,#e9edfb_75%,#f4f2fb_100%)]"
    >
      {/* Mjukt ljus bakom ikonerna */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_80%_at_65%_40%,rgba(255,255,255,0.8),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:items-center lg:gap-12">
        <div>
          <h2
            id="journey-title"
            className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink"
          >
            {t("journey.title")}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {t("journey.subtitle")}
          </p>
          <span
            aria-hidden
            className="mt-5 block h-0.5 w-12 rounded-full bg-accent/50"
          />
        </div>

        <div className="relative">
          {/* Glasband som binder ihop faserna (dator och surfplatta) */}
          <svg
            aria-hidden
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-[44px] lg:top-[52px] hidden h-24 w-full -translate-y-1/2 sm:block"
          >
            <defs>
              <linearGradient id="journey-ribbon" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#d9d2fb" stopOpacity="0" />
                <stop offset="0.15" stopColor="#cfc6fa" />
                <stop offset="0.5" stopColor="#c3cdf8" />
                <stop offset="0.85" stopColor="#cfc6fa" />
                <stop offset="1" stopColor="#d9d2fb" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 70 C 90 70 110 45 167 55 S 300 105 410 85 S 500 35 590 55 S 740 100 833 70 S 950 40 1000 50"
              fill="none"
              stroke="url(#journey-ribbon)"
              strokeWidth="14"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.75"
            />
            <path
              d="M0 64 C 90 64 110 40 167 49 S 300 99 410 79 S 500 29 590 49 S 740 94 833 64 S 950 34 1000 44"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.9"
            />
          </svg>

          <ol className="relative grid gap-8 sm:grid-cols-3 sm:gap-6">
            {phases.map((phase, i) => (
              <li
                key={phase.title}
                className="flex items-center gap-5 sm:flex-col sm:gap-0 sm:text-center"
              >
                <Image
                  src={PHASE_ICONS[i] ?? PHASE_ICONS[0]}
                  alt=""
                  width={336}
                  height={328}
                  sizes="(max-width: 640px) 80px, 112px"
                  className="h-auto w-20 shrink-0 drop-shadow-[0_14px_22px_rgba(91,69,214,0.18)] sm:w-24 lg:w-28"
                />
                <div className="sm:mt-4">
                  <h3 className="text-base font-semibold text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-slate-600 sm:mx-auto sm:max-w-[16rem]">
                    {phase.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
