import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  transpilePackages: ["three"],
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  headers() {
    // Standalone logo demo, not a page of the site: keep it out of search results.
    return [
      {
        source: "/logo-animation.html",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  redirects() {
    // MAT-03 was renamed; keep links to its old address working.
    return [
      {
        source: "/apricot-hard-carbon",
        destination: "/hybrid-supercapacitor",
        permanent: true,
      },
      {
        source: "/:lang(tr|en)/apricot-hard-carbon",
        destination: "/:lang/hybrid-supercapacitor",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
