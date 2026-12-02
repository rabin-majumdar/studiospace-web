import type { NextConfig } from "next";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [{ protocol: "https", hostname: "**" }],
    },
    async rewrites() {
        return [{ source: "/backend/:path*", destination: `${API_URL}/:path*` }];
    },
};

export default nextConfig;