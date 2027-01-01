import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MENU, MORE } from "@/lib/facts";
import { useLang } from "@/lib/i18n";
import { Logo } from "@/components/Logo";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      className="grid h-11 min-w-11 place-items-center rounded-full border border-white/30 px-3 text-[15px] font-semibold text-white transition-colors hover:border-bronze-l hover:text-bronze-l"
      aria-label={lang === "en" ? "切換至中文" : "Switch to English"}
      lang={lang === "en" ? "zh-Hant" : "en"}
    >
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}

// Header: indigo bar so the bronze logo reads; logo 60px desktop / 42px phone, shrink-0.
// Language switch sits outside the menu button.
const Header = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
    const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 12);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 bg-indigo text-white transition-shadow duration-300 ${solid || open ? "shadow-[0_12px_30px_-18px_rgba(0,0,0,.7)]" : ""}`}>
      <div className="wrap flex h-[64px] items-center justify-between gap-4 md:h-[88px]">
        <Link to="/" className="flex h-[42px] shrink-0 items-center no-underline md:h-[60px]" aria-label={t({ en: "HSIN HSIN 欣欣企業, home", zh: "欣欣企業 首頁" })}>
          <Logo className="h-full" />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {MENU.map((m) => (
            <Link key={m.href} to={m.href} aria-current={pathname === m.href ? "page" : undefined} className={`text-[17px] no-underline transition-colors hover:text-bronze-l ${pathname === m.href ? "text-bronze-l" : "text-white/90"}`}>{t(m.label)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <LangSwitch />
          <Link to="/contact" className="btn btn-bronze !min-h-[44px] !px-5 !text-[15px] max-md:hidden">{t({ en: "Get in touch", zh: "聯繫我們" })}</Link>
          <button
            className="grid h-11 w-11 place-items-center lg:hidden"
            aria-label={open ? t({ en: "Close menu", zh: "關閉選單" }) : t({ en: "Open menu", zh: "開啟選單" })}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-white transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-3 h-[2px] w-6 bg-bronze-l transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap border-t border-white/10 pb-7 pt-2 lg:hidden" aria-label="Mobile">
          {[...MENU, ...MORE].map((m) => (
            <Link key={m.href} to={m.href} className="block border-b border-white/10 py-4 font-display text-[26px] leading-tight text-white no-underline">{t(m.label)}</Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-bronze mt-5 w-full">{t({ en: "Get in touch", zh: "聯繫我們" })}</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
