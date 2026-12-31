import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/** Wraps every Markdown <table> in a plain horizontal scroll box (no breakout, no tabindex). */
function rehypeWrapTables() {
  const walk = (node) => {
    if (!node || !Array.isArray(node.children)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child?.type === 'element' && child.tagName === 'table') {
        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['md-table-scroll'] },
          children: [child],
        };
      } else {
        walk(child);
      }
    }
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://www.sakarijobs.blog',
  output: 'static',
  compressHTML: true,
  markdown: {
    rehypePlugins: [rehypeWrapTables],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
