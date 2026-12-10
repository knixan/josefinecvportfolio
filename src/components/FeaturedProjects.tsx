"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import { FEATURED_KEYS, PROJECT_DATA } from "./portfolio";
import { useTranslate } from "@/locales/use-locales";

export default function FeaturedProjects() {
  const { t } = useTranslate();

  return (
    <section
      id="projekt"
      className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-8 pt-12 lg:pt-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-medium text-white">
            {t("portfolio.featuredTitle")}
          </h2>
          <span className="mt-3 block h-0.5 w-14 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500" />
        </div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-pink-300 hover:text-pink-200 transition-colors"
        >
          {t("portfolio.seeAll")}
          <FaArrowRight className="text-xs" />
        </Link>
      </div>

      <div className="space-y-10 lg:space-y-14">
        {FEATURED_KEYS.map((key, index) => {
          const data = PROJECT_DATA[key];
          return (
            <ProjectCard
              key={key}
              index={index}
              title={t(`portfolio.projects.${key}.title`)}
              description={t(`portfolio.projects.${key}.description`)}
              image={data.image}
              alt={t(`portfolio.projects.${key}.alt`)}
              tech={data.tech}
              projectLink={data.projectLink}
              codeLink={data.codeLink}
              figmaLink={data.figmaLink}
            />
          );
        })}
      </div>
    </section>
  );
}
