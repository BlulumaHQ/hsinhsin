import { Helmet } from "react-helmet-async";

const SITE_URL = "https://hsinhsin.ca";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HSIN HSIN Family Enterprise",
  alternateName: ["HSIN HSIN", "欣欣企業"],
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  description:
    "HSIN HSIN (欣欣企業) is a Vancouver family enterprise founded in 1995. Its brands include Shinya AI & Digital Solutions (AI automation for businesses), HSIN HSIN Events & PR, and Cloud Nine College (online MBA and UK university pathways).",
  foundingDate: "1995",
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vancouver",
      addressRegion: "BC",
      addressCountry: "CA",
    },
  },
  founder: {
    "@type": "Person",
    name: "The Lin Family",
  },
  sameAs: [],
  subOrganization: [
    { "@type": "Organization", name: "Shinya AI & Digital Solutions", alternateName: "欣曜智能科技", url: "https://shinya.ai" },
    { "@type": "Organization", name: "HSIN HSIN Events & PR", alternateName: "欣欣向榮活動策劃公關", url: "https://hsinhsin.ca/companies/hsin-events" },
    { "@type": "EducationalOrganization", name: "Cloud Nine College", alternateName: "九霄學院", url: "https://hsinhsin.ca/cloud-nine-college" },
    { "@type": "Organization", name: "Cambridge Art Center", alternateName: "劍橋藝術中心", url: "https://hsinhsin.ca/companies/cambridge-art" },
    { "@type": "Organization", name: "La Petite Elli Coffee & Tea", url: "https://lapetiteelli.com" },
    { "@type": "Organization", name: "Sonykun Design", url: "https://sonykundesign.com" },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "HSIN HSIN Family Enterprise",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    "Vancouver family enterprise since 1995 — AI automation (Shinya), events & PR, online MBA (Cloud Nine College), art and lifestyle brands.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  email: "info@hsinhsin.ca",
};

const StructuredData = () => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
  </Helmet>
);

export default StructuredData;
