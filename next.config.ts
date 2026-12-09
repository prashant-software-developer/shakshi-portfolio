import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // shakshi.si is the main address; the first address keeps working and forwards there, path included.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "shakshi.fynolabs.si" }],
        destination: "https://shakshi.si/:path*",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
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
