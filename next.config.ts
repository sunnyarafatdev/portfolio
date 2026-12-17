import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";

// The "Download CV" button only shows once this file exists in /public.
const cvAvailable = existsSync(join(process.cwd(), "public", "cv", "arafat-sunny-cv.pdf"));

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CV_AVAILABLE: cvAvailable ? "1" : "",
  },
  images: {
    // Cloudflare deployment: disable Next's built-in optimizer.
    // Swap this for a Cloudflare Images loader later if you want on-the-fly resizing.
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
