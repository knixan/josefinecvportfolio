"use client";

import { FaRegStar, FaGlobe, FaRegCommentDots, FaServer } from "react-icons/fa";
import { getTechIcons } from "@/data/techIcons";
import { useTranslate } from "@/locales/use-locales";
import { SwedishFlag, BritishFlag } from "./Flags";

const programs = getTechIcons(
  "React, Angular, React Vite, Next.js, Node.js, ASP.NET Core, C#, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Shadcn, MUI, Sanity, PostgreSQL, Prisma, Supabase, Docker, Figma, Photoshop, Lightroom, Illustrator, Azure",
);

// Varumärkesfärger för kompetens-rutnätet, anpassade för ljus bakgrund
const BRAND_COLORS: Record<string, string> = {
  React: "#149eca",
  Angular: "#dd0031",
  "React Vite": "#a78bfa",
  "Next.js": "#111111",
  "Node.js": "#5fa04e",
  "ASP.NET Core": "#7c6cf2",
  "C#": "#a179dc",
  TypeScript: "#3178c6",
  JavaScript: "#d4b000",
  HTML: "#e34f26",
  CSS: "#2965f1",
  Tailwind: "#0ea5e9",
  Shadcn: "#111111",
  MUI: "#007fff",
  Sanity: "#f36458",
  PostgreSQL: "#699eca",
  Prisma: "#2d3748",
  Supabase: "#3ecf8e",
  Docker: "#2496ed",
  Figma: "#f24e1e",
  Photoshop: "#31a8ff",
  Lightroom: "#31a8ff",
  Illustrator: "#ff9a00",
  Azure: "#0089d6",
};

export default function Aside() {
  const { t } = useTranslate();
  const languages = [
    { label: t("aside.swedish"), flag: SwedishFlag },
    { label: t("aside.english"), flag: BritishFlag },
  ];

  return (
    <aside className="w-full lg:w-[38%] flex-none space-y-6">
      <div className="card p-6">
        <h3 className="flex items-center gap-3 text-lg font-medium text-ink">
          <FaServer className="text-accent" />
          {t("aside.productionTitle")}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {t("aside.productionText")}
        </p>
      </div>

      {/* Kompetens */}
      <div className="card p-6">
        <h3 className="flex items-center gap-3 text-lg font-medium text-ink">
          <FaRegStar className="text-accent" />
          {t("aside.skills")}
        </h3>
        <ul className="mt-6 grid grid-cols-4 sm:grid-cols-5 gap-x-2 gap-y-5">
          {programs.map((program) => (
            <li
              key={program.name}
              className="group flex flex-col items-center gap-1.5 text-center"
            >
              <program.icon
                className="text-2xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                style={{ color: BRAND_COLORS[program.name] ?? program.color }}
              />
              <span className="text-[11px] leading-tight text-slate-600">
                {program.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Språk */}
      <div className="card p-6">
        <h3 className="flex items-center gap-3 text-lg font-medium text-ink">
          <FaGlobe className="text-slate-600" />
          {t("aside.languages")}
        </h3>
        <div className="mt-4 flex items-center divide-x divide-slate-200">
          {languages.map(({ label, flag: Flag }) => (
            <span
              key={label}
              className="flex items-center gap-3 px-4 first:pl-0 text-sm text-slate-600"
            >
              <Flag />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Referenser */}
      <div className="card p-6">
        <h3 className="flex items-center gap-3 text-lg font-medium text-ink">
          <FaRegCommentDots className="text-accent" />
          {t("aside.references")}
        </h3>
        <p className="mt-3 pl-8 text-sm text-slate-500">
          {t("aside.referencesText")}
        </p>
      </div>

    </aside>
  );
}
