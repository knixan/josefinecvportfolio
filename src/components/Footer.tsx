"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChevronUp } from "react-icons/fa";
import { useTranslate } from "@/locales/use-locales";
import ContactCard from "./ContactCard";

export default function Footer() {
  const { t } = useTranslate();
  const pathname = usePathname();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-10">
        {/* Startsidans hero visar redan kontaktuppgifterna, övriga sidor visar dem här */}
        {pathname !== "/" && (
          <div className="mb-12 max-w-sm">
            <ContactCard />
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-slate-300">
          <div className="text-center sm:text-left">
            <p>© {new Date().getFullYear()} Josefine Eriksson Kod & Design</p>
            <p className="text-slate-400">{t("footer.allRightsReserved")}</p>
          </div>

          <div className="flex items-center gap-6">
            <nav className="flex items-center divide-x divide-white/15">
              <Link
                href="/"
                className="px-4 hover:text-white transition-colors"
              >
                {t("nav.cv")}
              </Link>
              <Link
                href="/portfolio"
                className="px-4 hover:text-white transition-colors"
              >
                {t("nav.portfolio")}
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={t("footer.backToTop")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-slate-300 hover:text-white hover:border-white/40 transition-colors"
            >
              <FaChevronUp className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
