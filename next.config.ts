import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // Note: If you encounter build issues with Prisma 7 + Turbopack,
  // you can disable Turbopack for production builds by uncommenting:
  // experimental: {
  //   turbo: {
  //     resolveAlias: false
  //   }
  // },
};

export default nextConfig;
