import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypeTableWrap } from './src/plugins/rehype-table-wrap.ts';

export default defineConfig({
  site: 'https://www.sakarijobs.blog',
  output: 'static',
  compressHTML: true,
  markdown: {
    rehypePlugins: [rehypeTableWrap],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
