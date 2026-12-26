/** @type {import('next').NextConfig} */
const nextConfig = {
  // Addresses from the earlier Boonifu site.
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/services/:slug", destination: "/#services", permanent: false },
      { source: "/contact", destination: "/#start", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:dir(films|clips|posters)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};
export default nextConfig;
