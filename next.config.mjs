/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local placeholder art is stored as SVG. Allowing SVG lets next/image serve it.
    // When Noah's real JPG/PNG photos are dropped in, this stays compatible.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // SWAP POINT: if you later host real photos on a CDN (Unsplash/Cloudinary/etc.),
    // add the hostname here, e.g. { protocol: 'https', hostname: 'images.unsplash.com' }.
    remotePatterns: [],
  },
};

export default nextConfig;
