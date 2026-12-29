import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { resolve } from 'node:path';

const pages = ['index', 'about', 'projects', 'contact', 'playground', 'projects/66-days', 'projects/pip', 'projects/robotic-mediator', 'projects/firstdate', 'projects/ospace'];

// Favicon and link preview (the card shown when a page is shared), added to every page's <head>.
// Preview images need a full URL, so SITE must match public/CNAME.
const SITE = 'https://www.fiongoy.com';
const headTags = {
  name: 'head-tags',
  transformIndexHtml(html: string, ctx: { path: string }) {
    const title = html.match(/<title>(.*?)<\/title>/)![1];
    // Same text as the page's own description, so every app shows one version.
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
      ?? 'Fion — product designer who builds what I design: researched, tested and coded with AI.';
    const url = SITE + ctx.path.replace(/index\.html$/, '');
    return html.replace('</head>', `<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Fion">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Fion, Product Designer. I design, code and test with AI.">
<meta name="twitter:card" content="summary_large_image">
</head>`);
  },
};

export default defineConfig({
  plugins: [react(), tailwind(), headTags],
  resolve: { alias: { '@': resolve(__dirname, 'src') } },
  build: {
    rollupOptions: { input: Object.fromEntries(pages.map(p => [p, resolve(__dirname, `${p}.html`)])) },
  },
});
