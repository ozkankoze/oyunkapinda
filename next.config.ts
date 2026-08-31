import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Ürün kapakları public Vercel Blob store'unda tutuluyor.
     * Blob URL'leri `<store-id>.public.blob.vercel-storage.com` biçiminde
     * olduğu için alt alan adı joker karakterle eşleniyor; başka hiçbir
     * dış kaynağa izin verilmiyor.
     */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
