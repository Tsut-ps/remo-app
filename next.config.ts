import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers の静的アセットとして配信するための静的エクスポート
  output: "export",

  // 画像最適化はサーバーが無いので無効化
  images: {
    unoptimized: true,
  },

  // /foo/ → /foo/index.html の形で出力する
  trailingSlash: true,
};

export default nextConfig;
