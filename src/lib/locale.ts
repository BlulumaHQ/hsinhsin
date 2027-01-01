export type Lang = "en" | "zh";

/** /zh/about -> zh. English has no prefix. */
export const langFromPath = (pathname: string): Lang => (/^\/zh(\/|$)/.test(pathname) ? "zh" : "en");
/** /zh/about -> /about */
export const neutralPath = (pathname: string) => pathname.replace(/^\/zh(?=\/|$)/, "").replace(/\/+$/, "") || "/";
/** /about -> /zh/about */
export const localPath = (path: string, lang: Lang) => (lang === "en" ? path : path === "/" ? "/zh" : `/zh${path}`);
