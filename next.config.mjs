const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The packaged zip is a static site with relative assets, so it can be hosted in any folder.
  // `next dev` stays normal: relative assets break chunk loading there.
  ...(isProd ? { output: "export", assetPrefix: "./" } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
