import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "@/lib/language-context";

const LANGUAGE_KEY = "ciclopyc-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ro");

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
      if (savedLanguage === "ro" || savedLanguage === "en") {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn("Could not read the saved language preference.", error);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const nextLanguage = language === "ro" ? "en" : "ro";
    try {
      window.localStorage.setItem(LANGUAGE_KEY, nextLanguage);
    } catch (error) {
      console.warn("Could not save the selected language.", error);
    }
    window.location.reload();
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

