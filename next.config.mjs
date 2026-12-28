/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/cv", destination: "/cv.pdf", permanent: false },
      ...["talentscout-forensics", "veridian-autonomous-factchecking"].map((slug) => ({
        source: `/blogs/${slug}`,
        destination: `/notebook/${slug}`,
        permanent: false,
      })),
      { source: "/blogs/:path*", destination: "/notebook", permanent: false },
      { source: "/opensource", destination: "https://github.com/shashank-tomar0", permanent: false },
      { source: "/projects/:id([a-zA-Z0-9_-]+)", destination: "/projects", permanent: false },
    ]
  },
  experimental: { cpus: 2 },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
}

export default nextConfig
