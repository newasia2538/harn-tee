import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return ["/share", "/edit", "/history", "/api"].flatMap((path) =>
      [path, `${path}/:path*`].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    );
  },
};

export default nextConfig;
