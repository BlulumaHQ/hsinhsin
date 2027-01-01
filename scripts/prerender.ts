// After `vite build`: write one real HTML file per page and language (/about, /zh/about, 404) with its text,
// title, description, canonical, hreflang and structured data, so Google and AI search can read the site
// without running JavaScript. Also writes sitemap.xml. The React app still starts on top of it.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin, type ResolvedConfig } from "vite";

type Lang = "en" | "zh";
const SITE = "https://hsinhsin.ca";

export default function prerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "hsinhsin-prerender",
    apply: "build",
    configResolved(c) { config = c; },
    async closeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      const tmp = path.resolve(config.root, "node_modules/.prerender");
      await build({
        root: config.root, configFile: false, logLevel: "error", publicDir: false,
        plugins: [react()],
        resolve: { alias: { "@": path.resolve(config.root, "src") } },
        ssr: { noExternal: true },
        build: { ssr: "src/entry-server.tsx", outDir: tmp, emptyOutDir: true, rollupOptions: { output: { format: "es", entryFileNames: "entry.mjs" } } },
      });
      const mod = await import(`${pathToFileURL(path.join(tmp, "entry.mjs")).href}?t=${Date.now()}`) as {
        routes: string[]; render: (p: string, l: Lang) => { html: string; head: string };
      };
      const template = fs.readFileSync(path.join(out, "index.html"), "utf8");
      const local = (p: string, l: Lang) => (l === "en" ? p : p === "/" ? "/zh" : `/zh${p}`);
      const write = (file: string, p: string, l: Lang) => {
        const { html, head } = mod.render(p, l);
        // The first photo on a page is usually the largest paint: start it with the HTML.
        fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
        fs.writeFileSync(path.join(out, file), template
          .replace('<html lang="en">', `<html lang="${l === "zh" ? "zh-Hant" : "en"}" data-lang="${l}">`)
          .replace("</head>", () => `    ${head}\n  </head>`)
          .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`));
      };
      for (const l of ["en", "zh"] as Lang[]) {
        for (const p of mod.routes) write(p === "/" ? (l === "en" ? "index.html" : "zh.html") : `${local(p, l).slice(1)}.html`, p, l);
        write(l === "en" ? "404.html" : "zh/404.html", "/404", l);
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = mod.routes.flatMap((p) => (["en", "zh"] as Lang[]).map((l) =>
        `  <url><loc>${SITE}${local(p, l)}</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE}${p}"/><xhtml:link rel="alternate" hreflang="zh-Hant" href="${SITE}${local(p, "zh")}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p}"/><lastmod>${today}</lastmod></url>`));
      fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
      config.logger.info(`prerender: ${mod.routes.length * 2} pages + 404 + sitemap.xml`);
    },
  };
}
