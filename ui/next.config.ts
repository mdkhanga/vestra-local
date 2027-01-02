// SPDX-License-Identifier: AGPL-3.0-or-later

import type { NextConfig } from "next";

// Static export: Tauri serves the files in ui/out; there is no Next.js server at runtime.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
