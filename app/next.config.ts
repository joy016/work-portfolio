import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small, ~20 KB) global CSS in <head> instead of a render-blocking
    // <link>. Production builds only. Remove this if the CSS ever grows large.
    inlineCss: true,
  },
};

export default nextConfig;
