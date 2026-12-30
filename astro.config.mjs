import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Build-time rehype plugin that wraps every rendered Markdown <table> inside
 * a horizontally scrollable container (.md-table-scroll) with zero client JS.
 */
function rehypeWrapTables() {
  const countHeaderCols = (tableNode) => {
    const thead = tableNode.children?.find((c) => c.type === 'element' && c.tagName === 'thead');
    const row = thead?.children?.find((c) => c.type === 'element' && c.tagName === 'tr');
    if (!row) return 0;
    return (row.children || []).filter((c) => c.type === 'element' && (c.tagName === 'th' || c.tagName === 'td')).length;
  };

  const walk = (node) => {
    if (!node || !Array.isArray(node.children)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child.type === 'element' && child.tagName === 'table') {
        const cols = countHeaderCols(child);
        const sizeClass =
          cols >= 8 ? 'md-table-wide' : cols >= 5 ? 'md-table-medium' : 'md-table-standard';
        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['md-table-scroll', sizeClass],
            role: 'region',
            tabIndex: 0,
            'aria-label': 'Scrollable data table',
          },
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
