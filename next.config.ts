import type { NextConfig } from "next";
import imageWidths from "./src/lib/image-widths.json";

const nextConfig: NextConfig = {
  output: "export",
  reactCompiler: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: imageWidths,
    imageSizes: [],
  },
};

export default nextConfig;
