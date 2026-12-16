import type { NextConfig } from "next";

// Hostinger no permite Turbopack: se compila con webpack (ver package.json).
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
