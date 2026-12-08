"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function LocalizationProvider({ children }: Props) {
  useEffect(() => {
    const updateDocumentLanguage = (language: string) => {
      const currentLanguage = language.startsWith("en") ? "en" : "sv";
      document.documentElement.lang = currentLanguage;
      window.localStorage.setItem("i18nextLng", currentLanguage);
    };

    i18n.on("languageChanged", updateDocumentLanguage);

    const savedLang = window.localStorage.getItem("i18nextLng");
    const browserLang = window.navigator.language.split("-")[0];
    const nextLang =
      savedLang ?? (["en", "sv"].includes(browserLang) ? browserLang : "sv");

    if (nextLang && nextLang !== i18n.language) {
      void i18n.changeLanguage(nextLang);
    } else {
      updateDocumentLanguage(i18n.language);
    }

    return () => i18n.off("languageChanged", updateDocumentLanguage);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
