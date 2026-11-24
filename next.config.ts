import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm", "remark-frontmatter"],
    rehypePlugins: ["rehype-slug"],
  },
});

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  serverExternalPackages: ["resend"],
  async redirects() {
    return [
      // Keep old ACID theme URLs working
      { source: "/lab", destination: "/notes", permanent: true },
      { source: "/lab/:path*", destination: "/notes/:path*", permanent: true },
      // Setup URL redirects
      {
        source: "/setup/keyboards/aula-f2022",
        destination: "/setup/keyboards/aula-s2022",
        permanent: true,
      },
      {
        source: "/setup/monitors/benq-zowie-xl-27",
        destination: "/setup/monitors/zowie-xl2731",
        permanent: true,
      },
      {
        source: "/setup/ups/apc-back-ups-1400xs",
        destination: "/setup/ups/apc-back-ups-bx1400ui",
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
