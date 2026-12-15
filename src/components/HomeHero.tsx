// Hero 工廠 — H04 Split Screen for HSIN HSIN 欣欣企業 (bilingual via LanguageContext)
import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";

import imgHeritage from "@/assets/hero-slide-2-new.webp";
import imgShinya from "@/assets/shinya-ai-automation-business-owner-vancouver.webp";
import imgEvents from "@/assets/hsinhsin-events-business-networking-reception-vancouver.webp";
import imgStudyCentre from "@/assets/cloud-nine-mba-study-centre-richmond.webp";

// header is fixed h-16 / md:h-20 and <main> is padded by the same amount, so the hero starts below it
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-144px)))]";

const PANEL = "hsl(30 8% 15%)"; // brand primary (earth)
const WARM = "hsl(22 18% 62%)"; // brand warm-light, lifted for contrast on the dark panel

type Cta = { to: string; label: string };

const isExternal = (to: string) => to.startsWith("http");
const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-accent-foreground font-sans font-medium text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 hover:bg-warm-dark";
const btnOutline =
  "inline-flex items-center justify-center px-7 py-3.5 border border-primary-foreground/35 text-primary-foreground/85 font-sans font-medium text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 hover:border-primary-foreground/70 hover:text-primary-foreground";

function CtaLink({ cta, className, children }: { cta: Cta; className: string; children: ReactNode }) {
  if (isExternal(cta.to))
    return <a href={cta.to} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  if (cta.to.startsWith("#"))
    return (
      <a
        href={cta.to}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById(cta.to.slice(1))?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        {children}
      </a>
    );
  return <Link to={cta.to} className={className}>{children}</Link>;
}

function Buttons({ primary, secondary }: { primary: Cta; secondary?: Cta }) {
  return (
    <div data-hero-in className="flex flex-wrap items-center gap-3 pt-2">
      <CtaLink cta={primary} className={btnPrimary}>
        {primary.label} <ArrowRight className="h-4 w-4" />
      </CtaLink>
      {secondary && <CtaLink cta={secondary} className={btnOutline}>{secondary.label}</CtaLink>}
    </div>
  );
}

/** Photo slide: solid brand panel on the left (desktop), bottom fade on mobile; the photo stays clear on the right. */
function SplitCopy({
  num, eyebrow, title, body, primary, secondary, zh,
}: {
  num: string; eyebrow: string; title: ReactNode; body: string; primary: Cta; secondary?: Cta; zh: boolean;
}) {
  return (
    <div className="relative h-full">
      {/* panel extends past the left edge so the text parallax never shows a gap */}
      <div
        aria-hidden
        className="absolute inset-y-0 -left-6 hidden w-[calc(46%+24px)] md:block lg:w-[calc(44%+24px)]"
        style={{ background: PANEL }}
      >
        <span className="absolute inset-y-0 right-0 w-px" style={{ background: "hsl(22 22% 42% / .6)" }} />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 md:hidden"
        style={{ background: `linear-gradient(0deg, ${PANEL} 0%, hsl(30 8% 15% / .88) 45%, hsl(30 8% 15% / .15) 100%)` }}
      />
      <div className="section-container relative flex h-full items-end pb-20 md:items-center md:pb-10">
        <div className="max-w-[calc(46%-40px)] space-y-5 max-md:max-w-none lg:max-w-[calc(44%-48px)]">
          <p data-hero-in className="flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: WARM }}>
            <span className="font-display text-base tracking-normal">{num}</span>
            <span className="h-px w-8" style={{ background: WARM }} />
            {eyebrow}
          </p>
          <h2
            data-hero-title
            className={`text-primary-foreground ${zh ? "font-chinese text-[clamp(30px,3.6vw,48px)] font-medium leading-[1.3] tracking-[0.04em]" : "font-display text-[clamp(36px,4.4vw,62px)] font-medium leading-[1.04] tracking-tight"}`}
          >
            {title}
          </h2>
          <p data-hero-in className="max-w-md text-[15px] font-light leading-relaxed text-primary-foreground/75 md:text-base">
            {body}
          </p>
          <Buttons primary={primary} secondary={secondary} />
        </div>
      </div>
    </div>
  );
}

/** Designed slide: brand panel + interactive dot field on the right with the 1995 mark. Carries the page's only h1. */
function DesignedSplit({ zh, t }: { zh: boolean; t: (en: string, zh: string) => string }) {
  return (
    <div className="relative h-full">
      <div aria-hidden className="absolute inset-y-0 -left-6 hidden w-[calc(54%+24px)] md:block" style={{ background: PANEL }}>
        <span className="absolute inset-y-0 right-0 w-px" style={{ background: "hsl(22 22% 42% / .6)" }} />
      </div>
      {/* right half: big heritage mark over the dot canvas */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] flex-col items-center justify-center md:flex">
        <span className="font-display text-[clamp(120px,15vw,230px)] font-light leading-none text-primary-foreground/90">1995</span>
        <span className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.4em]" style={{ color: WARM }}>
          {t("Vancouver · Two generations", "溫哥華 · 兩代傳承")}
        </span>
      </div>
      <div className="section-container relative flex h-full items-center pb-10">
        <div className="max-w-[calc(54%-56px)] space-y-6 max-md:max-w-none">
          <p data-hero-in className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: WARM }}>
            {t("HSIN HSIN Family Enterprise · Since 1995", "欣欣企業 · 1995 年創立")}
          </p>
          <h1
            data-hero-title
            className={`text-primary-foreground ${zh ? "font-chinese text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.25] tracking-[0.04em]" : "font-display text-[clamp(42px,5.6vw,80px)] font-medium leading-[1.02] tracking-tight"}`}
          >
            {zh ? <>一個家族，<br />經營長久的品牌</> : <>One Family.<br />Brands Built to Last.</>}
          </h1>
          <p data-hero-in className="max-w-lg text-[15px] font-light leading-relaxed text-primary-foreground/75 md:text-base">
            {t(
              "From a Vancouver framing studio to a family of brands in AI technology, events, education and culture.",
              "從溫哥華的畫框工作室出發，發展成橫跨 AI 科技、活動策劃、教育與文化的家族品牌。",
            )}
          </p>
          <Buttons
            primary={{ to: "#brands", label: t("Explore Our Brands", "認識旗下品牌") }}
            secondary={{ to: "/founder", label: t("Our Story", "我們的故事") }}
          />
          <p data-hero-in className="font-display text-2xl text-primary-foreground/50 md:hidden [@media(max-height:700px)]:hidden">1995</p>
        </div>
      </div>
    </div>
  );
}

export default function HomeHero() {
  const { lang, t } = useLanguage();
  const zh = lang === "zh";

  const slides = useMemo<HeroSlide[]>(
    () => [
      {
        kind: "designed",
        canvas: "dots",
        reveal: "fade",
        textFx: "chars",
        content: <DesignedSplit zh={zh} t={t} />,
      },
      {
        kind: "photo",
        src: imgHeritage,
        alt: t("Picture frames and tools in the original HSIN framing workshop", "欣欣畫框工作室裡的畫框與工具"),
        reveal: "shutters",
        textFx: "lines",
        content: (
          <SplitCopy
            zh={zh}
            num="01"
            eyebrow={t("Where it began", "起點")}
            title={zh ? <>從一間畫框工作室，<br />走到今天</> : <>It started with<br />a framing studio.</>}
            body={t(
              "In 1995 our family opened a framing studio in Vancouver. The craft, and the clients who trusted it, built everything that followed.",
              "1995 年，我們家在溫哥華開了一間畫框工作室。這份手藝，和信任它的客人，撐起了後來的一切。",
            )}
            primary={{ to: "/founder", label: t("Read Our Story", "閱讀我們的故事") }}
            secondary={{ to: "/about", label: t("About HSIN HSIN", "關於欣欣") }}
          />
        ),
      },
      {
        kind: "photo",
        src: imgShinya,
        alt: t("Vancouver business owner reviewing automated orders and follow-ups on her laptop", "溫哥華企業主在筆電上查看自動化訂單與客戶跟進"),
        reveal: "circle",
        textFx: "words",
        content: (
          <SplitCopy
            zh={zh}
            num="02"
            eyebrow={t("Shinya AI & Digital Solutions", "欣曜智能科技")}
            title={zh ? <>公司在運轉，<br />現在它能自己跑</> : <>Your business runs.<br />Now it can run itself.</>}
            body={t(
              "Custom AI automation that cuts admin hours and staffing costs for established business owners.",
              "為企業主量身打造 AI 自動化，省下行政時間與人力成本。",
            )}
            primary={{ to: "https://shinya.ai", label: t("Visit shinya.ai", "前往 shinya.ai") }}
            secondary={{ to: "/companies/shinya", label: t("About Shinya", "了解欣曜") }}
          />
        ),
      },
      {
        kind: "photo",
        src: imgEvents,
        alt: t("Guests networking at a Chinese-Canadian business reception organised by HSIN HSIN Events & PR", "欣欣向榮活動策劃公關舉辦的華人商業交流酒會"),
        reveal: "diagonal",
        textFx: "blur",
        content: (
          <SplitCopy
            zh={zh}
            num="03"
            eyebrow={t("HSIN HSIN Events & PR", "欣欣向榮活動策劃公關")}
            title={zh ? <>讓人記得的活動</> : <>Events people<br />remember.</>}
            body={t(
              "Brand launches, cultural festivals, corporate galas and PR, planned end to end.",
              "品牌發表、文化節慶、企業晚宴與公關，一手包辦。",
            )}
            primary={{ to: "/contact", label: t("Plan Your Event", "策劃你的活動") }}
            secondary={{ to: "/companies/hsin-events", label: t("See Our Work", "看我們的作品") }}
          />
        ),
      },
      {
        kind: "photo",
        src: imgStudyCentre,
        alt: t("Adult learners in a Cloud Nine College MBA study session in Richmond, BC", "九霄學院在列治文的 MBA 在職學員課堂"),
        reveal: "slices",
        textFx: "lines",
        content: (
          <SplitCopy
            zh={zh}
            num="04"
            eyebrow={t("Cloud Nine College", "九霄學院")}
            title={zh ? <>不用停下工作，<br />也能拿英國 MBA</> : <>A UK MBA, without<br />leaving your career.</>}
            body={t(
              "Online MBA and UK university pathways for working professionals. Book a free one-on-one consultation.",
              "專為在職人士設計的線上 MBA 與英國大學銜接課程。預約免費一對一諮詢。",
            )}
            primary={{ to: "/cloud-nine-college", label: t("Free MBA Consultation", "免費 MBA 諮詢") }}
            secondary={{ to: "/cloud-nine-college", label: t("Explore Programs", "探索課程") }}
          />
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  );

  return (
    <HeroStage
      key={lang}
      slides={slides}
      className={`bg-primary ${HERO_H}`}
      overlay="rgba(20,22,28,.12)"
      designedBg="radial-gradient(90% 110% at 82% 50%, hsl(22 22% 30%) 0%, hsl(25 14% 20%) 55%, hsl(30 8% 15%) 100%)"
      canvasColor="hsl(22 30% 72%)"
      accent="hsl(22 30% 62%)"
    />
  );
}
