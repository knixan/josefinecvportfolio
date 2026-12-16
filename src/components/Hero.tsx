"use client";

import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaRegEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";
import { useTranslate } from "@/locales/use-locales";
import { SOCIALS } from "./ContactCard";

export default function Hero() {
  const { t } = useTranslate();

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Dekorativ glasbild bakom porträttet */}
      <Image
        src="/image/hero.png"
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      {/* Mörkt från vänster (dator) eller uppifrån (mobil) som tonar ut mot bilden */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#11131b_0%,#11131b_55%,rgba(17,19,27,0.6)_72%,rgba(17,19,27,0)_90%)] lg:bg-[linear-gradient(90deg,#11131b_0%,#11131b_36%,rgba(17,19,27,0.75)_52%,rgba(17,19,27,0)_78%)]" />
      {/* Mjuk mörk ton uppifrån så att menyn går att läsa mot den ljusa bilden */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/90 via-ink/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-28 lg:pt-32 grid lg:grid-cols-[1.15fr_0.85fr] items-end gap-6 lg:gap-10">
        {/* Text */}
        <div className="pb-4 lg:pb-24">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight">
            Josefine
            <br />
            Eriksson<span className="text-accent-light">.</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-200">
            {t("aside.role")}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            {t("aside.bio1")}
          </p>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2.5">
              <FaMapMarkerAlt className="text-accent-light" aria-hidden />
              {t("aside.location")}
            </li>
            <li className="flex items-center gap-2.5">
              <FaRegEnvelope className="text-accent-light" aria-hidden />
              <a
                href="mailto:josefineeriksson@live.se"
                className="hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                josefineeriksson@live.se
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaPhoneAlt className="text-accent-light" aria-hidden />
              <a
                href="tel:+46762484234"
                className="hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                076-248 42 34
              </a>
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projekt"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/30 hover:bg-[#4c37c4] transition-colors"
            >
              {t("portfolio.scrollToProjects")}
              <FaArrowRight className="text-xs" aria-hidden />
            </a>
            <a
              href="/Pdf/CV-SE-JosefineEriksson.pdf"
              download="CV-SE-JosefineEriksson.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 hover:border-white/40 transition-colors"
            >
              <FaDownload className="text-xs text-accent-light" aria-hidden />
              {t("aside.downloadCvSv")}
            </a>
            <a
              href="/Pdf/CV-EN-JosefineEriksson.pdf"
              download="CV-EN-JosefineEriksson.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 hover:border-white/40 transition-colors"
            >
              <FaDownload className="text-xs text-accent-light" aria-hidden />
              {t("aside.downloadCvEn")}
            </a>
          </div>

          <div className="mt-7 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:text-white hover:border-white/40 transition-colors"
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>

        {/* Porträtt, frilagt mot bakgrunden och förankrat i nederkant.
            Behållaren har bildens proportioner så att masken tonar ut
            ärmarnas avskurna sidokanter och nederkanten. */}
        <div className="relative mx-auto aspect-[1086/1449] h-[22rem] max-w-full sm:h-[28rem] lg:h-[38rem] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent),linear-gradient(to_top,transparent,black_20%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
          <Image
            src="/image/josefine.png"
            alt="Josefine Eriksson"
            fill
            priority
            sizes="(max-width: 640px) 264px, (max-width: 1024px) 336px, 456px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
