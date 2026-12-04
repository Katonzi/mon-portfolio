import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    // Les seuls sites distants dont on accepte les images
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

// Indique à Next.js où trouver la configuration de next-intl
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);