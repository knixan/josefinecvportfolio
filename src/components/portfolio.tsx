"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import FigmaSection from "./FigmaSection";
import { useTranslate } from "@/locales/use-locales";

type Category = "featured" | "apps" | "websites" | "design";

export const FEATURED_KEYS: string[] = [
  "skeningeVvs",
  "snickarappen",
  "jobbsamlaren",
  "workeatout",
  "kladerEfterVader",
];

const PROJECT_KEYS: string[] = [
  "jobbsamlaren",
  "workeatout",
  "snickarappen",
  "nathanget",
  "jonnyerikssonKonst",
  "knegarloggen",
  "sweettimeUf",
  "kodochdesign",
  "skeningeVvs",
  "kladerEfterVader",
  "bMovies",
  "motionzone",
];

export const PROJECT_DATA: Record<
  string,
  {
    image: string;
    tech: string;
    categories: ("apps" | "websites")[];
    projectLink?: string;
    codeLink?: string;
    /** Extra kodlänk när ett projekt består av flera repon */
    secondaryCodeLink?: string;
    figmaLink?: string;
    /** Visar etiketten "Pågående" på projektkortet */
    ongoing?: boolean;
  }
> = {
  jobbsamlaren: {
    image: "/image/mockupbilder/jobbsamlaren.webp",
    tech: "React, Next.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma, Zod, BetterAuth, Gemini AI, Vitest",
    categories: ["apps"],
    projectLink: "https://jobbsamlaren.se/",
    codeLink: "https://github.com/knixan/jobbsamlaren",
    figmaLink:
      "https://www.figma.com/design/0PYh08ny8G7AgHuqeA41jV/Jobbsamlaren?node-id=0-1",
  },
  workeatout: {
    image: "/image/mockupbilder/workeatout.webp",
    tech: "React, Next.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma, pnpm, Zod, BetterAuth, Resend, UploadThing, Gemini AI, Vitest, PWA",
    categories: ["apps"],
    projectLink: "https://workeatout.se/",
    codeLink: "https://github.com/knixan/workeatout",
    figmaLink:
      "https://www.figma.com/design/LvCzsWhQHvI5p4MbcXCSa8/workeatout?node-id=0-1",
  },
  snickarappen: {
    image: "/image/mockupbilder/snickarappen.png",
    tech: "Figma",
    categories: ["apps"],
    figmaLink:
      "https://www.figma.com/design/8O8SuwBDK9u4OaM2lnDsxN/Snickarappen?node-id=0-1",
  },
  nathanget: {
    image: "/image/mockupbilder/näthänget.webp",
    tech: "React Vite, React Native, Expo, ASP.NET Core, C#, TypeScript, PostgreSQL, Entity Framework Core, pnpm, Turborepo",
    categories: ["apps"],
    codeLink: "https://github.com/knixan/nathanget-monorepo",
    ongoing: true,
  },
  jonnyerikssonKonst: {
    image: "/image/mockupbilder/jonnykonst.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Shadcn, Sanity CMS, PostgreSQL, Prisma, Stripe",
    categories: ["apps"],
    projectLink: "https://jonnyeriksson-konst.vercel.app/",
    codeLink: "https://github.com/knixan/jonnyeriksson-konst",
  },
  knegarloggen: {
    image: "/image/mockupbilder/knegarloggen.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma, pnpm, Zod, BetterAuth, Stripe, Nodmailer",
    categories: ["apps"],
    codeLink: "https://github.com/knixan/knegarloggen",
    ongoing: true,
    projectLink: "https://knegarloggen.vercel.app/",
  },

  skeningeVvs: {
    image: "/image/mockupbilder/skeningevvs.webp",
    tech: "React, Next.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma, Zod, BetterAuth, UploadThing, Vitest",
    categories: ["websites", "apps"],
    projectLink: "https://skeningevvs.se/",
    codeLink: "https://github.com/skeningevvs/skeningevvs",
    secondaryCodeLink: "https://github.com/knixan/skeningevvs-loggen",
    figmaLink:
      "https://www.figma.com/design/1PoUOOslnlnbY3KMLIlLwX/Untitled?node-id=0-1",
  },

  kladerEfterVader: {
    image: "/image/mockupbilder/kladereftervader.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, OpenWeatherMap API",
    categories: ["websites"],
    projectLink: "https://kladereftervader.vercel.app/",
    codeLink: "https://github.com/knixan/kladereftervader",
  },
  bMovies: {
    image: "/image/mockupbilder/b-movies.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma, Zod, BetterAuth",
    categories: ["apps"],
    codeLink: "https://github.com/knixan/b-movies",
    projectLink: "https://b-movies.vercel.app/",
  },
  motionzone: {
    image: "/image/mockupbilder/mozionzone.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Shadcn, PostgreSQL, Prisma",
    categories: ["apps"],
    projectLink: "https://motionzoneworld.com/",
    codeLink: "https://github.com/motionzoneproject/motionzoneproject",
  },

  sweettimeUf: {
    image: "/image/mockupbilder/sweettime.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Sanity CMS, Zod, BetterAuth, Shadcn, Nodmailer",
    categories: ["apps"],
    projectLink: "https://sweettimeuf.vercel.app/",
    codeLink: "https://github.com/knixan/sweettimeuf",
  },
  kodochdesign: {
    image: "/image/mockupbilder/kodochdesign.webp",
    tech: "React, Next.js, Node.js, TypeScript, Tailwind CSS, Shadcn",
    categories: ["websites"],
    projectLink: "https://kodochdesign.se/",
    codeLink: "https://github.com/knixan/kodochdesign",
  },

};

export default function Portfolio() {
  const { t } = useTranslate();
  const [activeFilter, setActiveFilter] = useState<Category>("featured");
  const tagline = t("portfolio.tagline", { returnObjects: true }) as string[];

  const filters: { key: Category; label: string }[] = [
    { key: "featured", label: t("filter.featured") },
    { key: "apps", label: t("filter.apps") },
    { key: "websites", label: t("filter.websites") },
    { key: "design", label: t("filter.design") },
  ];

  const filteredKeys =
    activeFilter === "featured"
      ? FEATURED_KEYS
      : activeFilter === "design"
        ? []
        : PROJECT_KEYS.filter(
            (key) => PROJECT_DATA[key].categories.includes(activeFilter),
          );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mörkt rubrikband, samma profil som startsidans hero */}
      <div className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_85%_20%,rgba(91,69,214,0.3),transparent_65%)]" />
        <header className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="max-w-2xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-slate-300">
            {Array.isArray(tagline) &&
              tagline.map((word, i) => (
                <span key={word} className="flex items-center gap-3">
                  {i > 0 && <span className="text-accent-light">·</span>}
                  {word}
                </span>
              ))}
          </p>
          <h1 className="mt-6 font-serif text-5xl sm:text-6xl font-medium tracking-tight text-white">
            {t("portfolio.title")}
            <span className="text-accent-light">.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300">
            {t("portfolio.subtitle")}
          </p>
          </div>
        </header>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-20 lg:pb-28">
        {/* Filterknappar */}
        <div className="mb-12 flex flex-wrap gap-3">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              aria-pressed={activeFilter === key}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeFilter === key
                  ? "bg-ink border-ink text-white"
                  : "border-slate-300 text-slate-600 hover:text-ink hover:border-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Projektkort */}
        {activeFilter !== "design" && (
          <div className="space-y-10 lg:space-y-14">
            {filteredKeys.map((key, index) => {
              const data = PROJECT_DATA[key];
              return (
                <ProjectCard
                  key={key}
                  index={index}
                  title={t(`portfolio.projects.${key}.title`)}
                  description={t(`portfolio.projects.${key}.description`)}
                  image={data.image}
                  eager={index === 0}
                  alt={t(`portfolio.projects.${key}.alt`)}
                  tech={data.tech}
                  projectLink={data.projectLink}
                  codeLink={data.codeLink}
              secondaryCodeLink={data.secondaryCodeLink}
              ongoing={data.ongoing}
                  figmaLink={data.figmaLink}
                />
              );
            })}
          </div>
        )}

        {/* Design-sektion */}
        {activeFilter === "design" && <FigmaSection />}
      </div>
    </div>
  );
}
