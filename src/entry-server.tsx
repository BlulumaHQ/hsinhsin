// Build-time pre-render entry (scripts/prerender.ts). Never shipped to the browser.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { localPath, type Lang } from "@/lib/locale";
import { companies } from "@/data/companies";
import { AppRoutes } from "./App";

// bluluma is not listed on this site, and Cloud Nine has its own page.
const COMPANY_PAGES = ["shinya", "hsin-events", "cambridge-art", "la-petite-elli", "sonykun-design", "hsin-framing"].filter((id) => companies.some((c) => c.id === id));
export const routes = ["/", "/about", "/companies", ...COMPANY_PAGES.map((id) => `/companies/${id}`), "/cloud-nine-college", "/founder", "/community", "/insights", "/contact"];

export function render(path: string, lang: Lang) {
  const ctx: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={ctx}>
      <QueryClientProvider client={new QueryClient()}>
        <LanguageProvider initialLang={lang}>
          <TooltipProvider>
            <StaticRouter location={localPath(path, lang)} basename={lang === "zh" ? "/zh" : undefined}>
              <AppRoutes />
            </StaticRouter>
          </TooltipProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </HelmetProvider>,
  );
  const h = ctx.helmet!;
  return { html, head: [h.title, h.meta, h.link, h.script].map((x) => x.toString()).join("\n    ") };
}
