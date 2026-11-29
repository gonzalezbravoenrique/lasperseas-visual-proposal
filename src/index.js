const PRIVATE_PREFIX = "/privado";

function privateUrl(url) {
  const next = new URL(url);
  next.pathname = `${PRIVATE_PREFIX}${next.pathname === "/" ? "/" : next.pathname}`;
  return next;
}

function assetRequest(request, url) {
  const assetUrl = new URL(url);
  assetUrl.pathname = assetUrl.pathname.slice(PRIVATE_PREFIX.length) || "/";
  return new Request(assetUrl, request);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cutoff = Date.parse(env.PUBLIC_UNTIL);

    if (!Number.isFinite(cutoff)) {
      return new Response("La ventana pública todavía no está configurada.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    const isPrivatePath = url.pathname === PRIVATE_PREFIX || url.pathname.startsWith(`${PRIVATE_PREFIX}/`);
    if (isPrivatePath) {
      return env.ASSETS.fetch(assetRequest(request, url));
    }

    if (Date.now() >= cutoff) {
      return Response.redirect(privateUrl(url), 302);
    }

    return env.ASSETS.fetch(request);
  }
};
