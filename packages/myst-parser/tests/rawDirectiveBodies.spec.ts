import { describe, expect, test } from 'vitest';
import { selectAll } from 'unist-util-select';
import { toText } from 'myst-common';
import type { GenericNode } from 'myst-common';
import { mystParse } from '../src';

function footnotes(src: string) {
  const tree = mystParse(src);
  return {
    tree,
    definitions: (selectAll('footnoteDefinition', tree) as GenericNode[]).map((n) => [
      n.identifier,
      toText(n),
    ]),
    references: selectAll('footnoteReference', tree).length,
  };
}

describe('directives with a body that is not parsed as myst', () => {
  test.each(['myst', 'code'])('footnotes in a %s body are not added to the page', (name) => {
    const body = 'Demo[^1].\n\n[^1]: Note\n\n    ![](image.png)';
    const { tree, definitions, references } = footnotes(`\`\`\`{${name}}\n${body}\n\`\`\`\n`);
    expect(definitions).toEqual([]);
    expect(references).toBe(0);
    expect(selectAll('image', tree)).toEqual([]);
    expect((selectAll(name, tree)[0] as GenericNode).value).toBe(body);
  });
  test('a footnote in a raw body does not replace the footnote of the page', () => {
    const { definitions, references } = footnotes(
      'Page[^1].\n\n[^1]: Page note\n\n```{myst}\nDemo[^1].\n\n[^1]: Demo note\n```\n',
    );
    expect(definitions).toEqual([['1', 'Page note']]);
    expect(references).toBe(1);
  });
  test('a footnote in a raw body does not define a reference on the page', () => {
    const { definitions, references } = footnotes('Page[^1].\n\n```{myst}\n[^1]: Demo note\n```\n');
    expect(definitions).toEqual([]);
    expect(references).toBe(0);
  });
  test('page footnotes remain available when parsing a role', () => {
    const { definitions, references } = footnotes('Page[^1]. {span}`Text[^1]`\n\n[^1]: Page note');
    expect(definitions).toEqual([['1', 'Page note']]);
    expect(references).toBe(2);
  });
  test('a raw body with nested directives is skipped up to its own end', () => {
    const { definitions } = footnotes(
      '````{note}\n```{myst}\n:::{note}\nDemo[^1]\n\n[^1]: Demo note\n:::\n```\nAfter[^2]\n\n[^2]: Real note\n````\n',
    );
    expect(definitions).toEqual([['2', 'Real note']]);
  });
  test('footnotes in a parsed body are still added to the page', () => {
    const { definitions, references } = footnotes(
      'Page[^1].\n\n```{note}\nNote[^2].\n\n[^1]: One\n[^2]: Two\n```\n',
    );
    expect(definitions).toEqual([
      ['1', 'One'],
      ['2', 'Two'],
    ]);
    expect(references).toBe(2);
  });
});
