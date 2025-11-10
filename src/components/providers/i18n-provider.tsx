"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Ensure i18n is initialized
    if (!i18n.isInitialized) {
      i18n.init();
    }
    
    // Update HTML lang attribute when language changes
    const handleLanguageChanged = (lng: string) => {
      if (typeof document !== "undefined") {
        document.documentElement.lang = lng;
      }
    };

    i18n.on("languageChanged", handleLanguageChanged);
    
    // Set initial lang
    if (typeof document !== "undefined") {
      document.documentElement.lang = i18n.language;
    }

    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, [i18n]);

  return <>{children}</>;
}

