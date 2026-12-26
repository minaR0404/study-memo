import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 番号入りの古い URL（/web/02-http/09-rest）を、番号なしの URL へ転送する
  async redirects() {
    return [
      {
        source: "/:top([a-z]+)/:n(\\d+)-:dir([^/]+)",
        destination: "/:top/:dir",
        permanent: false,
      },
      {
        source: "/:top([a-z]+)/:n(\\d+)-:dir([^/]+)/:m(\\d+)-:page([^/]+)",
        destination: "/:top/:dir/:page",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
