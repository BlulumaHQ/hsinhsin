import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { companies } from "@/data/companies";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import StructuredData from "@/components/StructuredData";
import HomeHero from "@/components/HomeHero";
import { ArrowRight } from "lucide-react";

import imgShinya from "@/assets/shinya-ai-automation-business-owner-vancouver.webp";
import imgHeritage from "@/assets/hero-slide-2-new.webp";
import imgEvents from "@/assets/hsinhsin-events-business-networking-reception-vancouver.webp";
import imgOnlineMba from "@/assets/cloud-nine-online-mba-study-at-home.webp";
import logoShinyaSmall from "@/assets/logo-shinya-small.png";
import logoEventsSmall from "@/assets/logo-hsin-pr-small.png";
import logoCloudNineSmall from "@/assets/logo-cloud-nine-small.png";

const featuredLogos: Record<string, string> = {
  shinya: logoShinyaSmall,
  "hsin-events": logoEventsSmall,
  "cloud-nine-college": logoCloudNineSmall,
};


type Featured = {
  id: string;
  img: string;
  alt: string;
  num: string;
  headlineEn: string;
  headlineZh: string;
  bodyEn: string;
  bodyZh: string;
  points: { en: string; zh: string }[];
  primary: { en: string; zh: string; to: string };
  secondary: { en: string; zh: string; to: string };
};

const featured: Featured[] = [
  {
    id: "shinya",
    img: imgShinya,
    alt: "Business owner checking an automated order and follow-up dashboard",
    num: "01",
    headlineEn: "AI that runs the busywork, so owners can run the business.",
    headlineZh: "讓 AI 處理瑣事，老闆專心經營",
    bodyEn: "Shinya builds custom AI systems for established companies, taking over the repetitive work that used to need extra staff. Here is what we typically automate:",
    bodyZh: "欣曜為已在營運的企業量身打造 AI 系統，把過去要多請人才做得完的重複工作交給系統。我們常幫企業自動化的有：",
    points: [
      { en: "Customer enquiries answered 24/7, leads logged automatically", zh: "客戶詢問 24 小時自動回覆，名單自動建檔" },
      { en: "Quotes and invoices generated in minutes", zh: "報價單、發票幾分鐘自動產生" },
      { en: "Bookings, reminders and follow-ups sent on time", zh: "預約、提醒、客戶跟進準時自動發出" },
      { en: "Orders and inventory synced across systems", zh: "訂單與庫存跨系統自動同步" },
      { en: "A weekly owner's report, without asking staff", zh: "每週老闆報表自動送到，不用問員工" },
    ],
    primary: { en: "Visit shinya.ai", zh: "前往 shinya.ai", to: "https://shinya.ai" },
    secondary: { en: "Learn more", zh: "了解更多", to: "/companies/shinya" },
  },
  {
    id: "hsin-events",
    img: imgEvents,
    alt: "Business networking reception planned by HSIN HSIN Events & PR",
    num: "02",
    headlineEn: "Launches, festivals and galas with a story worth telling.",
    headlineZh: "每一場活動，都值得被傳頌",
    bodyEn: "HSIN HSIN Events & PR plans brand launches, cultural festivals, exhibitions and corporate events for Vancouver's business and Chinese-Canadian communities — from concept, venue and sponsors to media coverage on the day.",
    bodyZh: "欣欣向榮活動策劃公關為溫哥華的企業與華人社群策劃品牌發表、文化節慶、展覽與企業活動，從概念、場地、贊助到當天的媒體曝光，全程負責。",
    points: [
      { en: "Brand launches & exhibitions", zh: "品牌發表與展覽" },
      { en: "Cultural festivals & galas", zh: "文化節慶與晚宴" },
      { en: "PR & media relations", zh: "公關與媒體關係" },
    ],
    primary: { en: "See our events", zh: "看我們辦過的活動", to: "/companies/hsin-events" },
    secondary: { en: "Plan your event", zh: "策劃你的活動", to: "/contact" },
  },
  {
    id: "cloud-nine-college",
    img: imgOnlineMba,
    alt: "Working professional attending an online MBA class from home after work",
    num: "03",
    headlineEn: "A UK-recognised MBA that fits around your career.",
    headlineZh: "配合你的工作節奏，完成英國認可的 MBA",
    bodyEn: "Through Cloud Nine College, HSIN HSIN connects working professionals with online MBA programs and UK university pathways. Book a free consultation and we will match you with the program that fits your goals, schedule and budget.",
    bodyZh: "欣欣透過九霄學院，為在職人士引薦線上 MBA 與英國大學銜接課程。預約免費諮詢，我們依你的目標、時間與預算，配對最適合的課程。",
    points: [
      { en: "Online MBA for professionals", zh: "在職人士線上 MBA" },
      { en: "UK university pathways", zh: "英國大學銜接課程" },
      { en: "Free one-on-one consultation", zh: "免費一對一諮詢" },
    ],
    primary: { en: "Book a free consultation", zh: "預約免費諮詢", to: "/cloud-nine-college" },
    secondary: { en: "Explore programs", zh: "探索課程", to: "/cloud-nine-college" },
  },
];

const familyIds = ["cambridge-art", "la-petite-elli", "sonykun-design"];

const isExternal = (to: string) => to.startsWith("http");

const CtaLink = ({ to, children, className }: { to: string; children: ReactNode; className: string }) =>
  isExternal(to) ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link to={to} className={className}>{children}</Link>
  );

const Index = () => {
  const { t } = useLanguage();
  const byId = (id: string) => companies.find((c) => c.id === id);
  const family = familyIds.map(byId).filter(Boolean) as typeof companies;
  const framing = byId("hsin-framing");

  return (
    <Layout>
      <SEO
        title="HSIN HSIN 欣欣企業 | Vancouver Family Enterprise — AI, Events & Education"
        description="HSIN HSIN is a Vancouver family enterprise since 1995. Our brands: Shinya AI automation for businesses, HSIN HSIN Events & PR, and Cloud Nine College online MBA."
        path="/"
      />
      <StructuredData />

      {/* ═══════════ HERO (Hero工廠 H04 Split Screen) ═══════════ */}
      <HomeHero />

      {/* ═══════════ WHO WE ARE ═══════════ */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-5">
              <p className="label-accent mb-4">{t("Who We Are", "關於欣欣")}</p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground leading-[1.1] mb-6">
                {t("A Vancouver family enterprise, two generations strong.", "溫哥華家族企業，兩代傳承")}
              </h2>
              <div className="divider-accent" />
            </div>
            <div className="lg:col-span-7 space-y-6 text-muted-foreground leading-[1.9] text-[15px] md:text-base">
              <p>
                {t(
                  "HSIN HSIN began in 1995 as a family framing studio in Vancouver. Today the next generation runs a family of focused brands — each one independent, each one built on the same promise: professional work, real relationships, and value that lasts.",
                  "欣欣 1995 年從溫哥華一間家族畫框工作室起步。今天由第二代接手，經營一系列專注的品牌：每個品牌獨立運作，但都守著同一個承諾——專業的服務、真誠的關係、經得起時間的價值。"
                )}
              </p>
              <blockquote className="border-l-2 border-accent/50 pl-6 font-display italic text-xl md:text-2xl text-foreground/85 leading-snug">
                {t("“Success only matters when it is transformed into lasting value.”", "「成功，只有轉化為長期價值，才有意義。」")}
                <footer className="not-italic font-sans text-[12px] tracking-[0.2em] uppercase text-muted-foreground mt-4">
                  Emily Lin · {t("CEO, HSIN HSIN", "欣欣企業 執行長")}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURED BRANDS ═══════════ */}
      <section id="brands" className="bg-primary text-primary-foreground py-24 md:py-32 scroll-mt-20">
        <div className="section-container">
          <div className="max-w-2xl mb-16 md:mb-24">
            <p className="label-accent text-accent/80 mb-4">{t("Our Brands", "旗下品牌")}</p>
            <h2 className="font-display text-3xl md:text-5xl text-primary-foreground leading-[1.1]">
              {t("Three brands. One family standard.", "三個品牌，同一個家族標準")}
            </h2>
          </div>

          <div className="space-y-24 md:space-y-36">
            {featured.map((f, i) => {
              const c = byId(f.id);
              if (!c) return null;
              const reverse = i % 2 === 1;
              return (
                <article key={f.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
                  <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={f.img} alt={f.alt} loading="lazy" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1200ms]" />
                    </div>
                  </div>
                  <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="flex items-center gap-5 mb-6">
                      <span className="font-display text-5xl md:text-6xl text-accent/80 leading-none">{f.num}</span>
                      <span className="bg-white/95 rounded-sm px-3 py-2 inline-flex items-center">
                        <img src={featuredLogos[f.id] || c.logo} alt={`${c.nameEn} logo`} loading="lazy" className="h-7 md:h-8 w-auto max-w-[130px] object-contain" />
                      </span>
                    </div>
                    <p className="text-accent text-[12px] uppercase tracking-[0.3em] font-semibold mb-3">
                      {t(c.nameEn, c.nameZh)}
                    </p>
                    <h3 className="font-display text-2xl md:text-4xl text-primary-foreground leading-[1.15] mb-6">
                      {t(f.headlineEn, f.headlineZh)}
                    </h3>
                    <p className="text-primary-foreground/65 leading-[1.85] text-[15px] mb-8">{t(f.bodyEn, f.bodyZh)}</p>
                    <ul className="space-y-3 mb-10">
                      {f.points.map((p) => (
                        <li key={p.en} className="flex items-start gap-3 text-primary-foreground/85 text-[15px] leading-relaxed">
                          <span className="w-5 h-[1px] bg-accent mt-[0.8em] shrink-0" />
                          {t(p.en, p.zh)}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-6">
                      <CtaLink to={f.primary.to} className="btn-primary bg-accent text-accent-foreground hover:bg-warm-dark">
                        {t(f.primary.en, f.primary.zh)}
                      </CtaLink>
                      <CtaLink to={f.secondary.to} className="inline-flex items-center gap-2 text-accent text-[13px] font-medium tracking-[0.1em] uppercase hover:gap-3 transition-all">
                        {t(f.secondary.en, f.secondary.zh)} <ArrowRight size={14} />
                      </CtaLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ MORE FROM THE FAMILY ═══════════ */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="section-container">
          <div className="max-w-2xl mb-14">
            <p className="label-accent mb-4">{t("More From the Family", "家族其他品牌")}</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground leading-[1.15]">
              {t("Culture, lifestyle and design, close to home.", "文化、生活與設計，貼近日常")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {family.map((c) => (
              <Link key={c.id} to={c.customPath || `/companies/${c.id}`} className="group bg-background p-8 md:p-12 flex flex-col">
                <div className="h-20 flex items-center mb-8">
                  <img src={c.logo} alt={`${c.nameEn} logo`} loading="lazy" className="max-h-20 w-auto object-contain" />
                </div>
                <p className="text-accent text-[11px] uppercase tracking-[0.3em] font-semibold mb-3">{t(c.categoryEn, c.categoryZh)}</p>
                <h3 className="font-display text-2xl text-foreground mb-4">{t(c.nameEn, c.nameZh)}</h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed flex-1 mb-8">{t(c.descEn, c.descZh)}</p>
                <span className="inline-flex items-center gap-2 text-accent text-[12px] font-medium tracking-[0.1em] uppercase group-hover:gap-3 transition-all">
                  {t("Learn more", "了解更多")} <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HERITAGE ═══════════ */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={imgHeritage} alt="Hand-finished picture frames from the original HSIN HSIN framing workshop" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="label-accent mb-4">{t("Where It Began · 1995", "從這裡開始 · 1995")}</p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground leading-[1.1] mb-8">
                {t("Built frame by frame.", "一框一框，做出來的家業")}
              </h2>
              <div className="divider-accent mb-8" />
              <p className="text-muted-foreground leading-[1.9] text-[15px] md:text-base mb-6">
                {t(
                  "Our parents founded Hsin Framing in Vancouver and spent decades framing art for collectors, galleries and designers. That workshop taught our family what still guides every brand today: patience, precision and pride in the finished piece.",
                  "爸媽在溫哥華創立欣欣畫框，數十年來為收藏家、畫廊與設計師裝裱作品。那間工作室教會我們的，至今仍是每個品牌的準則：耐心、精準，以及對成品的自豪。"
                )}
              </p>
              {framing && (
                <Link to="/founder" className="inline-flex items-center gap-2 text-accent text-[13px] font-medium tracking-[0.1em] uppercase hover:gap-3 transition-all">
                  {t("Read our family story", "閱讀家族故事")} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="bg-primary text-primary-foreground py-24 md:py-32">
        <div className="section-container text-center max-w-3xl mx-auto">
          <p className="label-accent text-accent/80 mb-6">{t("Work With Us", "與我們合作")}</p>
          <h2 className="font-display text-3xl md:text-5xl text-primary-foreground leading-[1.15] mb-6">
            {t("Tell us what you need. We'll connect you with the right brand.", "告訴我們你的需要，我們為你找對的品牌")}
          </h2>
          <p className="text-primary-foreground/60 text-[15px] max-w-xl mx-auto mb-10">
            {t(
              "AI automation, an event, an MBA, or a partnership — one message reaches our whole family.",
              "AI 自動化、活動策劃、MBA 課程或合作提案，一封訊息就能找到我們全家。"
            )}
          </p>
          <Link to="/contact" className="btn-primary bg-accent text-accent-foreground hover:bg-warm-dark">
            {t("Contact Us", "聯絡我們")}
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
