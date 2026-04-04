import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hindari salah deteksi root jika ada package-lock di luar folder proyek (mis. home).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
