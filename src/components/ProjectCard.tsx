"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaTimes, FaExpandAlt, FaGlobe, FaGithub, FaFigma } from "react-icons/fa";
import { getTechIcons } from "@/data/techIcons";
import { useTranslate } from "@/locales/use-locales";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  eager?: boolean;
  alt: string;
  tech: string;
  projectLink?: string;
  codeLink?: string;
  secondaryCodeLink?: string;
  figmaLink?: string;
  ongoing?: boolean;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  image,
  eager = false,
  alt,
  tech,
  projectLink,
  codeLink,
  secondaryCodeLink,
  figmaLink,
  ongoing = false,
  index,
}: ProjectCardProps) {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { t } = useTranslate();

  useEffect(() => {
    if (!isImageModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = imageButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsImageModalOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [isImageModalOpen]);

  const isReversed = index % 2 === 1;

  return (
    <>
      <article
        className={`card group flex flex-col md:flex-row gap-8 lg:gap-12 items-center p-5 lg:p-8 transition-all duration-300 hover:border-black/15 ${
          isReversed ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Bildbehållare - Optimerad för breda panoramabilder */}
        <button
          ref={imageButtonRef}
          type="button"
          className="w-full md:w-[60%] aspect-[16/9] relative rounded-xl overflow-hidden group/image cursor-pointer flex-none bg-white"
          onClick={() => setIsImageModalOpen(true)}
          aria-label={alt}
        >
          <Image
            src={image}
            alt={alt}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 680px"
            style={{ objectFit: "contain" }} // Garanterar att HELA bilden alltid syns
            className="transition-transform duration-700 group-hover/image:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-ink/25 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink shadow-lg shadow-black/30 scale-90 group-hover/image:scale-100 transition-transform duration-300">
              <FaExpandAlt className="text-white text-sm" />
            </div>
          </div>
        </button>

        {/* Textinnehåll */}
        <div className="w-full md:w-[40%] flex flex-col justify-between h-full space-y-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-lg font-medium text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              {ongoing && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {t("portfolio.ongoing")}
                </span>
              )}
            </div>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
              {title}
            </h3>
            <p className="mt-4 text-slate-600 text-sm leading-relaxed">
              {description}
            </p>
          </div>

          <div className="space-y-5 pt-5 border-t border-slate-200">
            {/* Länkar */}
            <div className="flex flex-wrap gap-3">
              {projectLink && (
                <Link
                  href={projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#4c37c4] transition-colors"
                >
                  <FaGlobe className="text-sm" />
                  {t("portfolio.linkWebsite")}
                </Link>
              )}
              {codeLink && (
                <Link
                  href={codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink hover:bg-slate-50 transition-colors"
                >
                  <FaGithub className="text-sm text-slate-500" />
                  {t("portfolio.linkGithub")}
                </Link>
              )}
              {secondaryCodeLink && (
                <Link
                  href={secondaryCodeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink hover:bg-slate-50 transition-colors"
                >
                  <FaGithub className="text-sm text-slate-500" />
                  {t("portfolio.linkGithubSecondary")}
                </Link>
              )}
              {figmaLink && (
                <Link
                  href={figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink hover:bg-slate-50 transition-colors"
                >
                  <FaFigma className="text-sm text-slate-500" />
                  {t("portfolio.linkFigma")}
                </Link>
              )}
            </div>

            {/* Teknologier */}
            <div className="flex flex-wrap gap-2">
              {getTechIcons(tech).map((techItem) => (
                <span
                  key={techItem.name}
                  className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-500"
                  title={techItem.name}
                >
                  <techItem.icon
                    className="text-xs"
                    style={{ color: techItem.color }}
                  />
                  <span className="text-slate-600 text-[11px] font-medium">
                    {techItem.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Bild-modal (Fullskärm) */}
      {isImageModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-ink/90 backdrop-blur-md"
            onClick={() => setIsImageModalOpen(false)}
          ></div>
          <div className="relative max-w-6xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center z-10">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsImageModalOpen(false)}
              className="absolute -top-12 right-0 text-slate-300 hover:text-white transition-colors p-2"
              aria-label={t("portfolio.closeImage")}
            >
              <FaTimes className="text-xl" />
            </button>
            <div className="relative border border-white/10 bg-white rounded-xl p-2 shadow-2xl max-w-full max-h-full">
              <Image
                src={image}
                alt={alt}
                width={1600}
                height={900}
                className="rounded-lg max-w-full max-h-[75vh] w-auto h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
