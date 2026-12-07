import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import imageSizes from "./image-sizes.json";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    globalNotFound: true,
    inlineCss: true,
  },
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: imageSizes.deviceSizes,
    imageSizes: imageSizes.imageSizes,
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

const devRedirects: NextConfig["redirects"] = async () => [{ source: "/", destination: "/en", permanent: false }];

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER ? { ...nextConfig, redirects: devRedirects } : nextConfig;
}
