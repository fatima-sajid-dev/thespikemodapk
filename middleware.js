// DRAFT — not pushed. Prepared 11 Dec 2026 evening check.
// Why: thespikemodapk.vercel.app still serves HTML pages with 200
// (homepage and /philippines-guide/ verified 11 Dec ~18:48 PKT),
// even though vercel.json has a host redirect rule. robots.txt on
// that host does 308 to the main domain, so the rule is live but
// static HTML wins over it. Canonical tags already point to
// thespikemodapk.site, so SEO risk is low, but the duplicate host
// should still 301. Edge Middleware runs before the filesystem,
// so this closes the gap. Push only on Haroon's approval, ideally
// bundled with the pending P1 push.
export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === "thespikemodapk.vercel.app") {
    url.hostname = "thespikemodapk.site";
    url.protocol = "https:";
    return Response.redirect(url, 301);
  }
}

export const config = {
  matcher: "/:path*",
};
