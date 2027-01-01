import { useLanguage } from "@/contexts/LanguageContext";
import type { T } from "@/lib/facts";

/** Same language switch as the rest of the site, for copy stored as { en, zh } pairs. */
export const useLang = () => {
  const { lang, setLang, t } = useLanguage();
  return { lang, setLang, t: (x: T) => t(x.en, x.zh) };
};
