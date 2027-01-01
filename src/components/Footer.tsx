import Go from "@/components/Go";
import { Mark } from "@/components/Logo";
import { BRANDS3, FACTS, FAMILY, MENU, MORE } from "@/lib/facts";
import { useLang } from "@/lib/i18n";

// Footer: the motto set large beside the client's own mark.
const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const link = "no-underline hover:text-bronze-l";
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <Mark className="pointer-events-none absolute -bottom-[16%] -right-[4%] h-[96%] text-bronze opacity-[0.16] max-md:-right-[30%] max-md:h-[56%]" />
      <div className="wrap relative grid gap-12 pb-12 pt-16 md:grid-cols-[1.3fr_1fr] md:gap-14 md:pb-20 md:pt-28">
        <div>
          <p className="zh text-[40px] leading-[1.15] tracking-[0.04em] text-white md:text-[76px]">專業・創新・非凡</p>
          <p className="mt-3 text-[18px] text-mist">{t({ en: "Professional · Innovative · Extraordinary — Rooted in Value.", zh: "為價值而生。永續經營，世代傳承。" })}</p>
          <a href={`mailto:${FACTS.email}`} className="mt-8 inline-block font-display text-[30px] text-bronze-l no-underline hover:text-white md:text-[40px]">{FACTS.email}</a>
          <p className="mt-1 text-[17px] text-mist">{t(FACTS.city)}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-[17px]">
          <ul className="grid content-start gap-3">
            {BRANDS3.map((b) => <li key={b.id}><Go href={b.page} className={`${link} font-semibold`}>{t(b.name)}</Go></li>)}
            {FAMILY.map((c) => <li key={c.id}><Go href={c.href} className={`${link} text-mist`}>{t(c.name)}</Go></li>)}
          </ul>
          <ul className="grid content-start gap-3">
            {[...MENU.slice(3), ...MORE].map((m) => <li key={m.href}><Go href={m.href} className={`${link} text-mist`}>{t(m.label)}</Go></li>)}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-1.5 py-6 text-[15px] text-mist md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {t(FACTS.group)}. {t({ en: "All rights reserved.", zh: "版權所有。" })}</span>
          <span>{t({ en: "Web design by", zh: "網站設計：" })} <a href="https://bluluma.com" target="_blank" rel="nofollow noopener noreferrer" className="ulink text-white">Bluluma Design</a></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
