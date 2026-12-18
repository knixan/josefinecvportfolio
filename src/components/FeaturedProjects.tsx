"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaChevronDown, FaFigma, FaGithub } from "react-icons/fa";
import { FEATURED_KEYS, PROJECT_DATA } from "./portfolio";
import { useTranslate } from "@/locales/use-locales";

function FeaturedCard({
  projectKey,
  large,
}: {
  projectKey: string;
  large: boolean;
}) {
  const { t } = useTranslate();
  const data = PROJECT_DATA[projectKey];
  const href = data.projectLink ?? data.codeLink;
  const description = t(`portfolio.projects.${projectKey}.description`);
  const descriptionId = useId();
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  // Visa knappen bara när texten faktiskt kortas av vid aktuell bredd
  useEffect(() => {
    const el = descriptionRef.current;
    if (!el || expanded) return;
    const measure = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [description, expanded]);

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(17,19,27,0.04),0_18px_40px_-24px_rgba(17,19,27,0.25)] transition-shadow duration-300 group-hover:shadow-[0_1px_2px_rgba(17,19,27,0.04),0_24px_50px_-22px_rgba(17,19,27,0.35)]">
        <Image
          src={data.image}
          alt={t(`portfolio.projects.${projectKey}.alt`)}
          fill
          sizes={
            large
              ? "(max-width: 768px) 100vw, 600px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          }
          className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {data.ongoing && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-light" />
            {t("portfolio.ongoing")}
          </span>
        )}
      </div>

      <div className={large ? "mt-5" : "mt-4"}>
        <h3
          className={`font-serif font-medium tracking-tight text-ink ${
            large ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {t(`portfolio.projects.${projectKey}.title`)}
        </h3>
        <p
          ref={descriptionRef}
          id={descriptionId}
          className={`mt-2 text-slate-600 leading-relaxed ${
            large ? "text-base" : "text-sm"
          } ${expanded ? "" : large ? "line-clamp-3" : "line-clamp-2"}`}
        >
          {description}
        </p>
        {(clamped || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={descriptionId}
            className="relative z-10 mt-1 inline-flex items-center gap-1.5 rounded text-sm font-medium text-slate-500 hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {expanded ? t("portfolio.readLess") : t("portfolio.readMore")}
            <FaChevronDown
              aria-hidden
              className={`text-[10px] transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          {href && (
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-ink transition-colors after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-background"
            >
              {t("portfolio.viewProject")}
              <FaArrowRight
                className="text-[10px] transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          )}
          {data.codeLink && data.projectLink && (
            <Link
              href={data.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-ink transition-colors"
            >
              <FaGithub aria-hidden />
              {t("portfolio.linkGithub")}
            </Link>
          )}
          {data.figmaLink && (
            <Link
              href={data.figmaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-ink transition-colors"
            >
              <FaFigma aria-hidden />
              {t("portfolio.linkFigma")}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  const { t } = useTranslate();
  const [first, second, ...rest] = FEATURED_KEYS;

  return (
    <section
      id="projekt"
      aria-labelledby="featured-title"
      className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-8 pt-16 lg:pt-24"
    >
      <div className="mb-10 flex flex-wrap items-end gap-x-8 gap-y-4">
        <h2
          id="featured-title"
          className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink"
        >
          {t("portfolio.featuredTitle")}
        </h2>
        <span
          aria-hidden
          className="hidden sm:block flex-1 mb-3 h-px bg-slate-300"
        />
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-ink transition-colors"
        >
          {t("portfolio.seeAll")}
          <FaArrowRight className="text-xs" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
        {[first, second].filter(Boolean).map((key) => (
          <FeaturedCard key={key} projectKey={key} large />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 sm:gap-8">
          {rest.map((key) => (
            <FeaturedCard key={key} projectKey={key} large={false} />
          ))}
        </div>
      )}
    </section>
  );
}
