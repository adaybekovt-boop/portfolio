import createMDX from '@next/mdx';
import createNextIntlPlugin from 'next-intl/plugin';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// Exposes Cloudflare bindings (env, ctx) to `next dev` via getCloudflareContext.
// No-op when run outside Workers context.
initOpenNextCloudflareForDev();

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  experimental: {
    mdxRs: true,
  },
};

export default withNextIntl(withMDX(nextConfig));
