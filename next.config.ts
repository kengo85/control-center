import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker(standalone)で最小実行イメージを作るため
  output: "standalone",
};

export default nextConfig;
