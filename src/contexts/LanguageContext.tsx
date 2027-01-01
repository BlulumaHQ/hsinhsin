import { createContext, useContext, useEffect, ReactNode } from "react";
import { langFromPath, localPath, neutralPath, type Lang } from "@/lib/locale";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (en: string, zh: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Each language has its own address (/about and /zh/about) so Google and AI search can read both.
export const LanguageProvider = ({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) => {
  const lang = initialLang ?? langFromPath(window.location.pathname);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.documentElement.dataset.lang = lang;
  }, [lang]);
  const setLang = (to: Lang) => {
    if (to !== lang) window.location.assign(localPath(neutralPath(window.location.pathname), to) + window.location.hash);
  };
  const t = (en: string, zh: string) => (lang === "en" ? en : zh);
  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
