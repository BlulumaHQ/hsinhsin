# Project rules
- Keep MBA referral destinations in a single page-specific configuration module so planned production URLs can change without editing presentation code.
- Scope Cloud Nine presentation and semantic theme overrides to its page wrapper so corporate pages and shared navigation retain their existing appearance.
- Use the existing LanguageContext for all Cloud Nine content, including metadata and accessible labels, to preserve the corporate language switcher.
- Homepage, header and footer follow the Jan 2027 design Sony approved: navy #172038, bronze #D7AE80, cotton #F4F3EF; Petrona + Mona Sans, LXGW WenKai TC for Chinese headings. The homepage leads with Shinya 欣曜, Events & PR, Cloud Nine, in that order. Copy lives in src/lib/facts.ts.
- No weaving / loom imagery or wording. No scroll-driven animation. Never redraw the logo (src/lib/logo-paths.ts).
- Every page is pre-rendered per language at build time (scripts/prerender.ts): English at /about, Chinese at /zh/about. New page = add it to `routes` in src/entry-server.tsx and its Chinese title/description to src/lib/seo-zh.ts. Unknown addresses must return 404.
