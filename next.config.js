/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Halaman QA kini menjadi bagian di homepage; link lama (mis. di PDF) tetap jalan
  async redirects() {
    return [{ source: '/qa', destination: '/#qa', permanent: false }];
  }
};

module.exports = nextConfig;
