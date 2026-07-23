/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Placeholder art ships as SVG in /public/img until the owner's real photos land.
    // next/image needs this to optimise SVGs; the CSP below neutralises the usual SVG risk,
    // and everything is first-party. Real JP/PNG photos are optimised normally with no flag.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
