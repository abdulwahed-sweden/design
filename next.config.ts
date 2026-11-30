import type { NextConfig } from "next"

import { BASE_PATH } from "./lib/site"

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (project site, served under /design).
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
}

export default nextConfig
