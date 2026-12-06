import type { NextConfig } from "next";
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

export default nextConfig;
