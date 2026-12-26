const CANONICAL_HOST = "smbuddy.co";
const REDIRECT_TO_CANONICAL_HOSTS = new Set([
  "www.smbuddy.co",
  "smbuddy-landing.pages.dev",
]);

const MARKDOWN_ROUTES = new Map([
  ["/", "/index.md"],
  ["/security", "/security.md"],
  ["/security/", "/security.md"],
  ["/seo-aeo", "/seo-aeo.md"],
  ["/seo-aeo/", "/seo-aeo.md"],
  ["/articles", "/articles/index.md"],
  ["/articles/", "/articles/index.md"],
  ["/privacy", "/privacy/index.md"],
  ["/privacy/", "/privacy/index.md"],
  ["/privacy.md", "/privacy/index.md"],
  ["/terms", "/terms/index.md"],
  ["/terms/", "/terms/index.md"],
  ["/terms.md", "/terms/index.md"],
]);

function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;
  // Respect explicit q=0 rejection.
  if (/text\/markdown\s*;\s*q\s*=\s*0(?:\.0+)?\b/.test(lower)) return false;
  return true;
}

function resolveMarkdownPath(pathname) {
  if (MARKDOWN_ROUTES.has(pathname)) {
    return MARKDOWN_ROUTES.get(pathname);
  }
  const articleMatch = pathname.match(/^\/articles\/([a-z0-9-]+)\/?$/i);
  if (articleMatch) {
    return `/articles/${articleMatch[1]}.md`;
  }
  return null;
}

function withNoIndex(response) {
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();

  // Redirect legacy *.pages.dev default host and www to the canonical domain.
  if (REDIRECT_TO_CANONICAL_HOSTS.has(host)) {
    const target = new URL(url.pathname + url.search, `https://${CANONICAL_HOST}`);
    return new Response(null, {
      status: 301,
      headers: {
        Location: target.toString(),
        "Cache-Control": "public, max-age=3600",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const isPreviewHost = host !== CANONICAL_HOST && host.endsWith(".pages.dev");

  if (request.method !== "GET" && request.method !== "HEAD") {
    const res = await next();
    return isPreviewHost ? withNoIndex(res) : res;
  }

  // Direct alias support for /privacy.md and /terms.md without route collisions.
  if (url.pathname === "/privacy.md" || url.pathname === "/terms.md") {
    const targetPath = MARKDOWN_ROUTES.get(url.pathname);
    if (targetPath && env?.ASSETS) {
      const mdUrl = new URL(targetPath, url.origin);
      const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, request));
      if (mdResponse.ok) {
        const headers = new Headers(mdResponse.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("Vary", "Accept");
        if (isPreviewHost) {
          headers.set("X-Robots-Tag", "noindex, nofollow");
        }
        return new Response(mdResponse.body, {
          status: mdResponse.status,
          statusText: mdResponse.statusText,
          headers,
        });
      }
    }
  }

  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.endsWith(".md") ||
    !prefersMarkdown(request.headers.get("Accept"))
  ) {
    const res = await next();
    return isPreviewHost ? withNoIndex(res) : res;
  }

  const markdownPath = resolveMarkdownPath(url.pathname);
  if (!markdownPath || !env?.ASSETS) {
    const res = await next();
    return isPreviewHost ? withNoIndex(res) : res;
  }

  const mdUrl = new URL(markdownPath, url.origin);
  const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, request));
  if (!mdResponse.ok) {
    const res = await next();
    return isPreviewHost ? withNoIndex(res) : res;
  }

  const headers = new Headers(mdResponse.headers);
  headers.set("Content-Type", "text/markdown; charset=utf-8");
  headers.set("Vary", "Accept");
  if (isPreviewHost) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return new Response(mdResponse.body, {
    status: mdResponse.status,
    statusText: mdResponse.statusText,
    headers,
  });
}
