import type { NextConfig } from "next";

// Every page is static, so the build is plain files that GitHub Pages can serve.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
