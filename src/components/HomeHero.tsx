import { useState } from "react";
import { BRANDS3 } from "@/lib/facts";
import { useLang } from "@/lib/i18n";

const POS = ["71% 50%", "50% 50%", "30% 50%"];

// Hero: the promise on the left, the three brands as tall photo panels on the right.
// Hover or focus a panel and it opens; click and it goes to that brand.
export function Hero() {
  const { t } = useLang();
  const [on, setOn] = useState(0);
  return (
    <section className="bg-indigo text-white lg:grid lg:h-[max(560px,min(780px,calc(100svh-128px)))] lg:grid-cols-[minmax(0,41fr)_minmax(0,59fr)] min-[1632px]:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]">
      <div className="flex flex-col justify-center px-5 pb-10 pt-12 md:px-12 lg:py-10 lg:pl-[max(48px,calc((100vw-1280px)/2+48px))] lg:pr-6">
        <h1 className="text-[52px] leading-[.98] md:text-[76px] lg:text-[clamp(52px,min(5.5vw,11svh),82px)] [[data-lang=zh]_&]:leading-[1.25] [[data-lang=zh]_&]:text-[38px] md:[[data-lang=zh]_&]:text-[56px] lg:[[data-lang=zh]_&]:text-[clamp(42px,min(4vw,8svh),64px)]">
          <span className="block">{t({ en: "One family.", zh: "一個家族，" })}</span>
          <span className="block text-bronze-l">{t({ en: "Brands built to last.", zh: "經營長久的品牌" })}</span>
        </h1>
        <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.6] text-white/85">
          {t({ en: "AI that takes busywork off your team, events planned from concept to press, and an online MBA. Three Vancouver brands, one family to call.", zh: "幫公司用 AI 處理重複工作、策劃一場活動，或進修線上 MBA。溫哥華三個品牌，找我們一家就好。" })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-bronze">{t({ en: "Tell us what you need", zh: "告訴我們你的需要" })}</a>
          <a href="#story" className="btn btn-line-l">{t({ en: "Our story", zh: "我們的故事" })}</a>
        </div>
      </div>
      <div className="trio sm:max-lg:h-[460px]" style={{ ["--cols" as string]: BRANDS3.map((_, i) => (i === on ? "1.7fr" : "1fr")).join(" ") }}>
        {BRANDS3.map((b, i) => (
          <a key={b.id} href={`#${b.id}`} className="trio-p" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} style={{ ["--pos" as string]: POS[i] }}>
            <img src={b.img} alt={t(b.alt)} width={1200} height={670} {...(i === 0 ? { fetchpriority: "high" } : {})} />
            <span className="trio-t"><b>{t(b.short)}</b><span>{t(b.kind)}</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
