import type { NextConfig } from "next";

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)
  : null;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabase
      ? [
          {
            protocol: supabase.protocol === "http:" ? "http" : "https",
            hostname: supabase.hostname,
            port: supabase.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
    // Only for a Supabase running on this computer during development.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(supabase?.hostname ?? ""),
  },
  async redirects() {
    return [
      { source: "/columns", destination: "/archive", permanent: true },
      { source: "/columns/:slug", destination: "/archive/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
