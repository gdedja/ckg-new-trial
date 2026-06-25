import type { NextConfig } from "next";

const devNetworkHosts = process.env.NEXT_DEV_NETWORK_HOSTS?.split(",")
  .map((h) => h.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  ...(devNetworkHosts?.length
    ? { allowedDevOrigins: devNetworkHosts }
    : {}),
};

export default nextConfig;
