import { defineConfig } from 'astro/config';

const base = '/breadth-of-view-web';

function rehypePrefixBase() {
  const cleanBase = base.replace(/\/+$/, '');

  const prefixValue = (val) => {
    if (typeof val !== 'string') return val;
    if (!val.startsWith('/') || val.startsWith('//')) return val;
    if (cleanBase && (val === cleanBase || val.startsWith(`${cleanBase}/`))) return val;
    return val === '/' ? `${cleanBase}/` : `${cleanBase}${val}`;
  };

  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.properties) {
      for (const attr of ['href', 'src', 'poster']) {
        if (attr in node.properties) {
          node.properties[attr] = prefixValue(node.properties[attr]);
        }
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        walk(child);
      }
    }
  };

  return (tree) => {
    if (cleanBase) walk(tree);
  };
}

export default defineConfig({
  site: 'https://superbowl1463.github.io',
  base,
  markdown: {
    rehypePlugins: [rehypePrefixBase],
  },
});
