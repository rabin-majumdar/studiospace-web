// import type { NextConfig } from "next";

// const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

// const nextConfig: NextConfig = {
//     images: {
//         remotePatterns: [
//             { protocol: "https", hostname: "images.pexels.com" },
//             { protocol: "https", hostname: "i.ibb.co" },
//             { protocol: "https", hostname: "i.postimg.cc" },
//             { protocol: "https", hostname: "lh3.googleusercontent.com" },
//         ],
//     },
//     async rewrites() {
//         return [{ source: "/backend/:path*", destination: `${API_URL}/:path*` }];
//     },
// };

// export default nextConfig;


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