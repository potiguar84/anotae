import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {},
  transpilePackages: ['@mdxeditor/editor'],
  reactStrictMode: true,
  webpack: (config) => {
      // this will override the experiments
      config.experiments = { ...config.experiments, topLevelAwait: true }
      // this will just update topLevelAwait property of config.experiments
      // config.experiments.topLevelAwait = true
      return config
    },

  // Removido o bloco de configuração webpack; preferencialmente use a configuração Turbopack.
  allowedDevOrigins: ['192.168.1.3', "192.168.0.101"],
  logging: {
    fetches: {
      fullUrl: true,      // Logs the full URL of your fetch requests
      hmrRefreshes: true, // Logs fetch requests restored from HMR cache
    },
    serverFunctions: true, // Logs Server Action invocations
    browserToTerminal: true, // Forwards browser logs (console.log) to terminal (dev only)
  },
};

export default nextConfig;
