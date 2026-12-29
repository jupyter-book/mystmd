import { describe, expect, test } from 'vitest';
import { unified } from 'unified';
import { VFile } from 'vfile';
import { mathTransform, mathPlugin, mathNestingTransform } from './math';
import { codeBlockToDirectiveTransform } from './code';
import { select } from 'unist-util-select';
import type { Math } from 'myst-spec-ext';

const ARRAY_ALIGN = `\\begin{align*}
  L=
  \\left(
    \\begin{array}{*{16}c}
       . &  &   &   &  &   &   &   \\\\
      1 & .  &  &   &   &  &   &   \\\\
        & 1 & . &  &   &   &  &   \\\\
        &   & 1 & . &   &   &   &  \\\\
      1 &   &   &   & . &  &   &     \\\\
        & 1 &   &   & 1 & . &  &      \\\\
        &   & 1 &   &   & 1 & . &    \\\\
        &   &   & 1 &   &   & 1 & .   \\\\
    \\end{array}
  \\right),
\\end{align*}`;

const EQNARRAY = `\\mathbb{E}(\\hat{U}_{ij}) &=& (1-4 \\alpha) \\mathbb{E}(F_{ij}) + \\alpha( \\mathbb{E}(F_{i-1j}) + \\mathbb{E}(F_{i+1j}) + \\mathbb{E}(F_{ij-1}) + \\mathbb{E}(F_{ij+1})) \\\\ &=& (1-4 \\alpha) \\hat F_{ij} + \\alpha( \\hat F_{i-1j} + \\hat F_{i+1j} + \\hat F_{ij-1} + \\hat F_{ij+1}),`;

describe('Test math transformations', () => {
  test('Array alignment', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: ARRAY_ALIGN } as any;
    const tree = { children: [mathNode] } as any;
    mathTransform(tree, file);
    expect(mathNode.error).toBeUndefined();
    expect(mathNode.html).toBeTruthy();
  });
  test('Array alignment -- error', () => {
    const file = new VFile();
    const mathNode = {
      type: 'math',
      // Replace the expression with something that isn't caught
      value: ARRAY_ALIGN.replace('{array}{*{16}c}', '{array}{*c}'),
    } as any;
    const tree = { children: [mathNode] } as any;
    mathTransform(tree, file);
    expect(mathNode.error).toBe(true);
    expect(mathNode.message.includes('Unknown column alignment')).toBe(true);
  });
  test('\\begin{eqnarray}', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: EQNARRAY } as any;
    const tree = { children: [mathNode] } as any;
    mathTransform(tree, file);
    expect(file.messages[0].message.includes('\\begin{align*}')).toBe(true);
    expect(file.messages[0].note?.includes("Expected 'EOF'")).toBe(true);
    expect(mathNode.error).toBeUndefined();
    expect(mathNode.html).toBeTruthy();
  });
  test('Test raises warning', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: '\\x' } as any;
    const tree = { children: [mathNode] } as any;
    mathTransform(tree, file);
    expect(file.messages.length).toBe(1);
    expect(file.messages[0].message.includes('Undefined control sequence: \\x')).toBe(true);
    expect(file.messages[0].fatal).toBe(true);
  });
  test('Test no warning on macro replacement', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: '\\bf{y}' } as any;
    const tree = { children: [mathNode] } as any;
    mathTransform(tree, file, { macros: { '\\bf': '{\\mathbf #1}' } });
    expect(file.messages.length).toBe(0);
  });
  test('Flattens KaTeX HTML strings to avoid cons-string heap bloat', () => {
    const file = new VFile();
    const count = 3000;
    const nodes = Array.from({ length: count }, (_, i) => {
      const p = Math.floor(i / 400);
      const f = i % 400;
      return {
        type: 'inlineMath',
        value: `\\sum_{i=1}^{${p}} \\frac{x_{i}^{${f}}}{\\sqrt{i+${f}}} \\leq \\int_0^{${p}} g_{${f}}(t)\\,dt`,
      } as any;
    });
    const tree = { children: nodes } as any;
    const heapBefore = process.memoryUsage().heapUsed;
    mathTransform(tree, file);
    const heapAfter = process.memoryUsage().heapUsed;
    const totalChars = nodes.reduce((sum, node) => sum + (node.html?.length ?? 0), 0);
    const bytesPerChar = (heapAfter - heapBefore) / totalChars;
    expect(file.messages.length).toBe(0);
    expect(totalChars).toBeGreaterThan(0);
    // Unflattened V8 cons strings retain >6 bytes/char; flattened strings stay near ~2 bytes/char.
    expect(bytesPerChar).toBeLessThan(3.5);
  });
});

describe('Test math transform as a plugin', () => {
  test('Test basic pipeline', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: '\\bf{y}' } as any;
    const tree = { type: 'root', children: [mathNode] } as any;
    unified()
      .use(mathPlugin, { macros: { '\\bf': '{\\mathbf #1}' } })
      .runSync(tree, file);
    expect(file.messages.length).toBe(0);
  });
  test('Test basic pipeline with error', () => {
    const file = new VFile();
    const mathNode = { type: 'math', value: '\\x' } as any;
    const tree = { type: 'root', children: [mathNode] } as any;
    unified().use(mathPlugin).runSync(tree, file);
    expect(file.messages.length).toBe(1);
    expect(file.messages[0].message.includes('Undefined control sequence: \\x')).toBe(true);
    expect(file.messages[0].fatal).toBe(true);
  });
});

describe('Test math nesting transformation', () => {
  test('Unnest a single math paragraph', () => {
    const file = new VFile();
    const paragraph = {
      type: 'paragraph',
      children: [{ type: 'math', value: '' }],
    } as any;
    const tree = { children: [paragraph] } as any;
    expect(tree.children[0].type).toBe('paragraph');
    mathNestingTransform(tree, file);
    expect(tree.children[0].type).toBe('math');
  });
  test('Unnest math in paragraph with other content', () => {
    const file = new VFile();
    const paragraph = {
      type: 'paragraph',
      class: 'importantClass',
      children: [
        { type: 'text', value: 'Hello' },
        { type: 'math', value: '' },
        { type: 'text', value: 'math!' },
      ],
    } as any;
    const tree = { type: 'root', children: [{ type: 'block', children: [paragraph] }] } as any;
    expect(tree.children[0].children[0].type).toBe('paragraph');
    mathNestingTransform(tree, file);
    expect(tree.children[0].children[0].type).toBe('paragraph');
    expect(tree.children[0].children[0].class).toBe('importantClass');
    expect(tree.children[0].children[1].type).toBe('math');
    expect(tree.children[0].children[2].type).toBe('paragraph');
    expect(tree.children[0].children[2].class).toBe('importantClass');
  });
});

describe('Test math code block transformation', () => {
  test('Block paragraph', () => {
    const file = new VFile();
    const tree = { children: [{ type: 'code', lang: 'math', value: 'Ax = b' }] } as any;
    codeBlockToDirectiveTransform(tree, file, { translate: ['math'] });
    expect(tree.children[0].type).toBe('math');
    expect(tree.children[0].lang).toBeUndefined();
    expect(tree.children[0].value).toBe('Ax = b');
  });
});

describe('Test math tightness', () => {
  test.each([
    [
      true,
      [
        {
          type: 'paragraph',
          children: [
            { type: 'text', value: 'a\n' }, // Newlines are added in the dollar-math parser
            { type: 'math', value: '' },
            { type: 'text', value: '\nb' }, // Newlines are added in the dollar-math parser
          ],
        },
      ],
    ],
    [
      'before',
      [
        {
          type: 'paragraph',
          children: [
            { type: 'text', value: 'a\n' }, // Newlines are added in the dollar-math parser
            { type: 'math', value: '' },
          ],
        },
        {
          type: 'paragraph',
          children: [{ type: 'text', value: 'b' }],
        },
      ],
    ],
    [
      'after',
      [
        {
          type: 'paragraph',
          children: [{ type: 'text', value: 'a' }],
        },
        {
          type: 'paragraph',
          children: [
            { type: 'math', value: '' },
            { type: 'text', value: '\nb' }, // Newlines are added in the dollar-math parser
          ],
        },
      ],
    ],
    [
      undefined,
      [
        {
          type: 'paragraph',
          children: [{ type: 'text', value: 'a' }],
        },
        {
          type: 'math',
          value: '',
        },
        {
          type: 'paragraph',
          children: [{ type: 'text', value: 'b' }],
        },
      ],
    ],
  ])('math tightness %s', (tight, children) => {
    const file = new VFile();
    const tree = { type: 'root', children } as any;
    expect((select('math', tree) as Math)?.tight).toBe(undefined);
    mathNestingTransform(tree, file);
    expect((select('math', tree) as Math)?.tight).toBe(tight);
    // Also ensure that the \n are deleted
    delete (select('math', tree) as Math).tight;
    expect(tree.children).toEqual([
      {
        type: 'paragraph',
        children: [{ type: 'text', value: 'a' }],
      },
      {
        type: 'math',
        value: '',
      },
      {
        type: 'paragraph',
        children: [{ type: 'text', value: 'b' }],
      },
    ]);
  });
});
