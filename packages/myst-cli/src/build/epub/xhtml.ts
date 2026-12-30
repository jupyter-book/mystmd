import type { Element } from 'hast';
import { toXast } from 'hast-util-to-xast';
import type { GenericNode } from 'myst-common';
import { createHtmlId } from 'myst-common';
import { htmlToMdast, mystToHast } from 'myst-to-html';
import rehypeParse from 'rehype-parse';
import { unified } from 'unified';
import { remove } from 'unist-util-remove';
import { select } from 'unist-util-select';
import { visit } from 'unist-util-visit';
import { toXml } from 'xast-util-to-xml';
import type { RendererData } from '../../transforms/types.js';

export function escapeXml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function xhtml(title: string, language: string, body: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${language}">
<head><title>${escapeXml(title)}</title></head>
<body>${body}</body>
</html>`;
}

const parseHtml = unified().use(rehypeParse, { fragment: true });
const renderHtml = unified().use(mystToHast);

// Use the resolved children of these nodes in place of the HTML renderer's placeholders.
const elements = new Map([
  ['include', 'div'],
  ['embed', 'div'],
  ['margin', 'aside'],
  ['details', 'details'],
  ['summary', 'summary'],
  ['cite', 'cite'],
  ['citeGroup', 'span'],
  ['captionNumber', 'span'],
]);

function resolveLink(node: GenericNode, links: Map<string, string>) {
  const url = node.url || '';
  const href = links.get(url) ?? url;
  if (url && !links.has(url) && !/^(https?:|mailto:|tel:|#)/i.test(url)) {
    // A reference outside the selected chapters has no destination in this book.
    node.type = 'epubElement';
    node.data = { hName: 'span' };
    return;
  }
  const target =
    node.type === 'crossReference' && node.kind !== 'page'
      ? node.html_id || createHtmlId(node.identifier)
      : undefined;
  node.type = 'link';
  node.url = target ? `${href}#${target}` : href;
}

export function renderChapter(
  page: RendererData,
  links: Map<string, string>,
  addImage: (src: string) => string,
) {
  const { mdast, references } = page;
  const citations = Object.values(references.cite?.data ?? {});
  if (citations.length) {
    mdast.children.push({
      type: 'heading',
      depth: 2,
      children: [{ type: 'text', value: 'References' }],
    });
    for (const { html } of citations) {
      mdast.children.push(...htmlToMdast(html));
    }
  }

  remove(mdast, 'comment');
  visit(mdast, (node: GenericNode) => {
    if (node.type === 'link' || node.type === 'crossReference') {
      resolveLink(node, links);
      return;
    }
    if (node.type === 'captionNumber') {
      node.children?.push({ type: 'text', value: ' ' });
    } else if (node.html_id) {
      node.identifier = node.html_id;
      node.data ??= {};
      node.data.hProperties = { ...node.data.hProperties, id: node.html_id };
    }
    const tagName = elements.get(node.type);
    if (tagName) {
      node.type = 'epubElement';
      node.data = { ...node.data, hName: tagName };
    }
    if ((node.type === 'math' || node.type === 'inlineMath') && node.html) {
      // Keep only KaTeX's MathML. Its HTML output requires external fonts and styles.
      const math = select('[tagName=math]', parseHtml.parse(node.html));
      if (math) {
        node.data = {
          hName: node.type === 'math' ? 'div' : 'span',
          hProperties: { id: node.identifier },
          hChildren: [math],
        };
        node.type = 'epubMath';
      }
    }
  });
  const tree = renderHtml.runSync(mdast);
  visit(tree, 'element', (node: Element) => {
    const props = node.properties;
    if (node.tagName === 'img') {
      props.src = addImage(String(props.src));
      props.alt ??= '';
      for (const dim of ['width', 'height']) {
        const size = props[dim];
        if (size && !/^\d+$/.test(String(size))) {
          if (/^\d+(\.\d+)?(%|px|em|rem)$/.test(String(size))) {
            props.style = `${props.style ?? ''}${dim}:${size};`;
          }
          delete props[dim];
        }
      }
    }
  });
  return {
    body: toXml(toXast(tree), { closeEmptyElements: true }),
    math: !!select('[tagName=math]', tree),
  };
}
