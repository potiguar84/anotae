import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  // Removido o bloco de configuração webpack; preferencialmente use a configuração Turbopack.
  allowedDevOrigins: ['192.168.1.3'],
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
