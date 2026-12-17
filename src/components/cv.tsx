"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaChevronRight,
} from "react-icons/fa";
import type { ReactNode } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useTranslate } from "@/locales/use-locales";

function Collapsible({
  id,
  title,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/80 bg-[linear-gradient(100deg,#efecfb_0%,#f4f2fc_55%,#f6f5fc_100%)] shadow-[0_1px_2px_rgba(17,19,27,0.04),0_10px_28px_-18px_rgba(91,69,214,0.35)]">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left transition-colors hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
      >
        <span className="font-serif text-lg font-medium tracking-tight text-ink">
          {title}
        </span>
        <FiChevronDown
          aria-hidden
          className={`shrink-0 text-lg text-ink transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        id={`${id}-panel`}
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/80 px-6 py-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function CV() {
  const { t } = useTranslate();
  const [openJob, setOpenJob] = useState<string | null>(null);
  const [openApproach, setOpenApproach] = useState<string | null>(null);
  const toggleApproach = (id: string) =>
    setOpenApproach((current) => (current === id ? null : id));

  const approachProjects = t("approach.projects", {
    returnObjects: true,
  }) as { title: string; text: string }[];
  const workflow = t("approach.workflow", { returnObjects: true }) as {
    title: string;
    description: string;
  }[];

  const jobs = [
    "erakcins",
    "codeAndDesign",
    "frontend",
    "retail",
    "graphicDesigner",
  ];

  const educations = ["fullstack", "itProfile", "construction"];

  const stack = [
    {
      label: "Frontend",
      items: [
        "React",
        "Next.js",
        "Vite",
        "React Native",
        "TanStack",
        "Tailwind CSS",
        "Shadcn",
        "Zod",
      ],
    },
    { label: "Backend", items: ["Node.js", "Hono", "TypeScript"] },
    {
      label: t("aside.stackDatabase"),
      items: ["PostgreSQL", "Prisma", "Supabase", "Docker"],
    },
  ];

  return (
    <div className="flex-1 min-w-0 space-y-14">
      {/* Hej hej! */}
      <section>
        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
          <div>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-ink">
              {t("aside.greeting")}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p className="font-medium text-ink">{t("aside.jobTitle")}</p>
              <p>{t("aside.bio2")}</p>
              <p>{t("aside.bio3")}</p>
              <p>{t("aside.bio4")}</p>
            </div>
          </div>

          {/* Porträtt, frilagt mot en ljuslila yta. Ramen har bildens
              proportioner så att de avskurna kanterna följer ramen. */}
          <div className="relative order-first aspect-[1086/1449] w-40 overflow-hidden rounded-2xl bg-[#eeebfb] ring-1 ring-black/[0.06] sm:order-none sm:mt-1 sm:w-48 lg:w-52">
            <Image
              src="/image/josefine.webp"
              alt="Josefine Eriksson"
              fill
              sizes="(max-width: 640px) 160px, (max-width: 1024px) 192px, 208px"
              className="object-cover object-bottom"
            />
          </div>
        </div>

        {/* Primär stack */}
        <div className="card mt-8 p-6">
          <h3 className="flex items-center gap-3 text-lg font-medium text-ink">
            <FaCode className="text-accent" />
            {t("aside.primaryStack")}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
            {stack.map((item) => (
              <div key={item.label} className="sm:px-4 sm:first:pl-0">
                <p className="text-sm font-medium text-ink">{item.label}</p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-[#eeebfb] px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Så tänker jag & Arbetsflöde */}
        <div className="mt-4 space-y-3">
          <Collapsible
            id="mindset"
            title={t("approach.mindsetTitle")}
            open={openApproach === "mindset"}
            onToggle={toggleApproach}
          >
            <p className="text-sm leading-relaxed text-slate-600">
              {t("approach.mindsetIntro")}
            </p>
            <div className="mt-5 space-y-4">
              {approachProjects.map((project) => (
                <div
                  key={project.title}
                  className="border-l-2 border-accent/40 pl-4"
                >
                  <h4 className="text-sm font-medium text-ink">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {project.text}
                  </p>
                </div>
              ))}
            </div>
          </Collapsible>

          <Collapsible
            id="workflow"
            title={t("approach.workflowTitle")}
            open={openApproach === "workflow"}
            onToggle={toggleApproach}
          >
            <ul className="space-y-4">
              {workflow.map((step) => (
                <li
                  key={step.title}
                  className="border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-slate-600"
                >
                  <span>
                    <strong className="block font-medium text-ink">{step.title}</strong>
                    <span className="mt-1 block">{step.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Collapsible>
        </div>
      </section>

      {/* Arbetslivserfarenhet */}
      <section>
        <h2 className="flex items-center gap-3 font-serif text-3xl font-medium tracking-tight text-ink">
          <FaBriefcase className="text-xl text-accent" aria-hidden />
          {t("cv.workExperience")}
        </h2>

        <ol className="relative mt-6 ml-2 space-y-3 border-l border-slate-300">
          {jobs.map((key) => {
            const bullets = t(`cv.jobs.${key}.bullets`, {
              returnObjects: true,
            }) as string[];
            const isOpen = openJob === key;
            return (
              <li key={key} className="relative pl-8">
                <span className="absolute -left-[7px] top-6 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/15" />

                <div className="card overflow-hidden rounded-xl">
                  <button
                    type="button"
                    onClick={() => setOpenJob(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-slate-50 transition-colors"
                  >
                    <span>
                      <span className="block font-medium text-ink">
                        {t(`cv.jobs.${key}.title`)}
                      </span>
                      <span className="block text-sm text-slate-500">
                        {t(`cv.jobs.${key}.company`)} ·{" "}
                        {t(`cv.jobs.${key}.period`)}
                      </span>
                    </span>
                    <FaChevronRight
                      className={`shrink-0 text-xs text-slate-500 transition-transform duration-300 ${
                        isOpen ? "rotate-90 text-accent" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      {Array.isArray(bullets) && bullets.length > 0 && (
                        <ul className="space-y-1.5 border-t border-slate-200 px-5 py-4">
                          {bullets.map((bullet, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Utbildning */}
      <section>
        <h2 className="flex items-center gap-3 font-serif text-3xl font-medium tracking-tight text-ink">
          <FaGraduationCap className="text-xl text-accent" aria-hidden />
          {t("cv.education")}
        </h2>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {educations.map((key) => {
            const bullets = t(`cv.educations.${key}.bullets`, {
              returnObjects: true,
            }) as string[];
            return (
              <div key={key} className="border-l-2 border-accent/40 pl-4">
                <h3 className="text-sm font-medium text-ink">
                  {t(`cv.educations.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {t(`cv.educations.${key}.period`)}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {t(`cv.educations.${key}.school`)}
                </p>

                {Array.isArray(bullets) && bullets.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
