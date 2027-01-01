import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import { localPath } from "@/lib/locale";
import { SEO_ZH } from "@/lib/seo-zh";

const SITE_URL = "https://hsinhsin.ca";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface SEOProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

const SEO = ({ title, description, path, ogImage = DEFAULT_OG_IMAGE }: SEOProps) => {
  const { lang } = useLanguage();
  const [tt, dd] = (lang === "zh" && SEO_ZH[path]) || [title, description];
  const url = (l: "en" | "zh") => `${SITE_URL}${localPath(path, l)}`;

  return (
    <Helmet>
      <title>{tt}</title>
      <meta name="description" content={dd} />
      <link rel="canonical" href={url(lang)} />
      <link rel="alternate" hrefLang="en" href={url("en")} />
      <link rel="alternate" hrefLang="zh-Hant" href={url("zh")} />
      <link rel="alternate" hrefLang="x-default" href={url("en")} />

      <meta property="og:title" content={tt} />
      <meta property="og:description" content={dd} />
      <meta property="og:url" content={url(lang)} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="HSIN HSIN Family Enterprise" />
      <meta property="og:locale" content={lang === "zh" ? "zh_TW" : "en_CA"} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={tt} />
      <meta name="twitter:description" content={dd} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};

export default SEO;
