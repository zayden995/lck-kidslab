// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { config } from './src/config.ts';

export default defineConfig({
  site: config.siteUrl,
  server: { port: 4323 }, // Dev and preview. Each local project has its own port.
  // Pages are built as /programmes/little-architects.html, which Vercel serves at
  // /programmes/little-architects with no redirect (cleanUrls in vercel.json). Flyer QR codes rely on this.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Baloo 2',
      cssVariable: '--font-baloo',
      fallbacks: ['ui-rounded', 'sans-serif'],
      options: {
        variants: [{ weight: '400 800', style: 'normal', src: ['./src/assets/fonts/baloo-2.woff2'] }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { weight: '200 800', style: 'normal', src: ['./src/assets/fonts/atkinson-hyperlegible-next.woff2'] },
        ],
      },
    },
  ],
});
