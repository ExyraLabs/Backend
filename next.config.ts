import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Backend-only configuration

  async headers() {
    return [
      {
        // matching all API routes
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          {
            key: "Access-Control-Allow-Origin",
            value: "http://localhost:3000",
          }, // replace this your actual origin
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT,OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization, x-copilotkit-runtime-client-gql-version, x-copilotkit-frontend-url, x-copilotkit-request-type, x-copilotkit-session-id, x-copilotkit-integration-source, x-copilotkit-user-id, x-copilotkit-thread-id, x-copilotkit-run-id, x-copilotkit-public-api-key",
          },
        ],
      },
    ];
  },

  // Only allow API routes
  async rewrites() {
    return [
      {
        source: "/health",
        destination: "/api/health",
      },
    ];
  },

  // Disable static generation for API-only backend
  output: "standalone",
  poweredByHeader: false,
  compress: true,

  // Exclude unnecessary file watching
  webpack: (config, { dev }) => {
    if (dev) {
      // Reduce file watching to only necessary directories
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          "**/public/**",
          "**/docs/**",
          "**/app/**", // Exclude the frontend app directory
        ],
      };
    }
    return config;
  },
};

export default nextConfig;
