// Serves the built site: one HTML file per page and language, real 404s, security headers.
// - www.<domain> and http → 301 to https://<domain> (one address for SEO).
// - noindex on platform hosts (*.workers.dev etc.) only; the custom domain stays indexable.
const PLATFORM_HOST = /(^|\.)(lovable\.app|workers\.dev|pages\.dev|netlify\.app)$/i;
const APEX = "hsinhsin.ca";

const SECURITY = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": "frame-ancestors 'self'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.replace(/\.$/, "");

    if (host === `www.${APEX}` || (host === APEX && url.protocol === "http:")) {
      return Response.redirect(`https://${APEX}${url.pathname}${url.search}`, 301);
    }

    let response = await env.ASSETS.fetch(request);
    if (response.status === 404 && (request.method === "GET" || request.method === "HEAD")) {
      const page = await env.ASSETS.fetch(new Request(new URL(/^\/zh(\/|$)/.test(url.pathname) ? "/zh/404" : "/404", url), request));
      response = new Response(page.body, { status: 404, headers: page.headers });
    }
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(SECURITY)) headers.set(k, v);
    if (PLATFORM_HOST.test(host)) headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};
