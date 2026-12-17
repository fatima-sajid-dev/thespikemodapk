// Edge Middleware — canonical host + clean URL redirects.
// 1. thespikemodapk.vercel.app duplicate host 301s to thespikemodapk.site
//    (live since 12 Dec 2026, commit 46fd2f33; vercel.json host rule loses
//    to static HTML, middleware runs before the filesystem).
// 2. /index.html duplicate URLs 301 to the clean trailing-slash URL
//    (added 17 Dec 2026: GSC showed /pc-guide/index.html and
//    /the-spike-v8-update/index.html as "Alternate page with proper
//    canonical tag" — both served 200 alongside /pc-guide/ etc.).
export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === "thespikemodapk.vercel.app") {
    url.hostname = "thespikemodapk.site";
    url.protocol = "https:";
    return Response.redirect(url, 301);
  }
  if (url.pathname === "/index.html" || url.pathname.endsWith("/index.html")) {
    url.pathname = url.pathname.slice(0, -"index.html".length);
    return Response.redirect(url, 301);
  }
}

export const config = {
  matcher: "/:path*",
};
