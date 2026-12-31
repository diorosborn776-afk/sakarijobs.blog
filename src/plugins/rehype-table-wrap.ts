interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function countHeaderColumns(tableNode: HastNode): number {
  const thead = tableNode.children?.find(
    (child) => child.type === 'element' && child.tagName === 'thead'
  );
  const firstRow =
    thead?.children?.find((child) => child.type === 'element' && child.tagName === 'tr') ??
    tableNode.children
      ?.find((child) => child.type === 'element' && child.tagName === 'tbody')
      ?.children?.find((child) => child.type === 'element' && child.tagName === 'tr');

  if (!firstRow || !Array.isArray(firstRow.children)) return 0;

  return firstRow.children.filter(
    (cell) => cell.type === 'element' && (cell.tagName === 'th' || cell.tagName === 'td')
  ).length;
}

function hasClass(node: HastNode, target: string): boolean {
  const classes = node.properties?.className;
  if (Array.isArray(classes)) return classes.includes(target);
  if (typeof classes === 'string') return classes.split(/\s+/).includes(target);
  return false;
}

/**
 * Build-time rehype plugin that wraps every Markdown <table> in a responsive
 * .sj-table-shell with overflow hint bar, ‹ › scroll buttons, synced top
 * horizontal scrollbar, scrollable region, optional sticky first column
 * (4+ columns), and right-edge gradient fade. Zero external dependencies.
 */
export function rehypeTableWrap() {
  const walk = (node: HastNode | undefined, insideShell = false): void => {
    if (!node || !Array.isArray(node.children)) return;
    if (hasClass(node, 'sj-table-shell') || hasClass(node, 'sj-table-wrap')) {
      insideShell = true;
    }

    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (!insideShell && child.type === 'element' && child.tagName === 'table') {
        const cols = countHeaderColumns(child);
        const wrapClasses = ['sj-table-wrap'];
        if (cols >= 4) wrapClasses.push('pin-first-col');

        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['sj-table-shell'],
            'data-cols': String(cols),
          },
          children: [
            {
              type: 'element',
              tagName: 'div',
              properties: {
                className: ['sj-table-bar'],
                hidden: true,
              },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['sj-table-hint'] },
                  children: [{ type: 'text', value: 'Swipe sideways →' } as HastNode],
                },
                {
                  type: 'element',
                  tagName: 'div',
                  properties: { className: ['sj-table-controls'] },
                  children: [
                    {
                      type: 'element',
                      tagName: 'button',
                      properties: {
                        type: 'button',
                        className: ['sj-scroll-btn'],
                        'data-dir': '-1',
                        'aria-label': 'Scroll table left',
                      },
                      children: [{ type: 'text', value: '‹' } as HastNode],
                    },
                    {
                      type: 'element',
                      tagName: 'button',
                      properties: {
                        type: 'button',
                        className: ['sj-scroll-btn'],
                        'data-dir': '1',
                        'aria-label': 'Scroll table right',
                      },
                      children: [{ type: 'text', value: '›' } as HastNode],
                    },
                  ],
                },
              ],
            },
            {
              type: 'element',
              tagName: 'div',
              properties: {
                className: ['sj-top-scroll'],
                'aria-hidden': 'true',
                hidden: true,
              },
              children: [
                {
                  type: 'element',
                  tagName: 'div',
                  properties: { className: ['sj-top-scroll-inner'] },
                  children: [],
                },
              ],
            },
            {
              type: 'element',
              tagName: 'div',
              properties: {
                className: wrapClasses,
                role: 'region',
                tabIndex: 0,
                'aria-label': 'Scrollable data table',
              },
              children: [child],
            },
            {
              type: 'element',
              tagName: 'div',
              properties: {
                className: ['sj-table-fade'],
                'aria-hidden': 'true',
              },
              children: [],
            },
          ],
        };
      } else {
        walk(child, insideShell);
      }
    }
  };

  return (tree: HastNode): void => {
    walk(tree, false);
  };
}
