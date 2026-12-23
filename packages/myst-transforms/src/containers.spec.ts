import { describe, expect, test } from 'vitest';
import { u } from 'unist-builder';
import { VFile } from 'vfile';
import type { GenericNode, GenericParent } from 'myst-common';
import { containerChildrenTransform } from './containers';

function caption() {
  return u('caption', [u('paragraph', [u('text', 'my caption')])]);
}

function image(placeholder = false) {
  return u('image', { url: 'my-image.png', placeholder });
}

function outputs() {
  // Assume that the contents of the output have been rendered!
  return u('outputs', [u('output', [image()])]);
}

function anywidget() {
  return u('anywidget', { esm: './widget.mjs', id: 'w1', model: {} });
}

function table() {
  return u('table', [u('tableRow', [u('tableCell', [u('text', 'cell')])])]);
}

function include(children?: GenericNode[]): GenericNode {
  return children ? u('include', { file: 'file.md' }, children) : u('include', { file: 'file.md' });
}

function gridItem(children: GenericNode[] = [u('paragraph', [u('text', 'item')])]) {
  return u('grid-item', children);
}

function grid() {
  return u('grid', {
    columns: [1, 2, 2, 2],
    children: [gridItem(), gridItem(), gridItem()],
  });
}

function container(children: GenericNode[], kind = 'figure'): GenericParent {
  children.forEach((child) => {
    if (child.type === 'container') child.subcontainer = true;
  });
  return u('container', { kind }, children);
}

function rootContainer(children: GenericNode[], kind = 'figure'): GenericParent {
  return u('root', [u('block', [container(children, kind)])]);
}

describe('Test containerChildrenTransform', () => {
  test('figure with one image is unchanged', async () => {
    const mdast = rootContainer([image()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([image()]));
  });
  test('figure with one image and caption is unchanged', async () => {
    const mdast = rootContainer([image(), caption()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([image(), caption()]));
  });
  test('figure with anywidget and caption is unchanged', async () => {
    const mdast = rootContainer([anywidget(), caption()]);
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    expect(mdast).toEqual(rootContainer([anywidget(), caption()]));
    expect(file.messages.filter((m) => m.fatal)).toHaveLength(0);
  });
  test('figure with outputs and caption is unchanged', async () => {
    const mdast = rootContainer([outputs(), caption()]);
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    expect(mdast).toEqual(rootContainer([outputs(), caption()]));
    expect(file.messages.filter((m) => m.fatal)).toHaveLength(0);
  });
  test('figure with grid and caption is unchanged', async () => {
    const mdast = rootContainer([grid(), caption()]);
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    expect(mdast).toEqual(rootContainer([grid(), caption()]));
    expect(file.messages.filter((m) => m.fatal)).toHaveLength(0);
  });
  test('figure with caption and one image is reordered', async () => {
    const mdast = rootContainer([caption(), image()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([image(), caption()]));
  });
  test('figure with image and placeholder is unchanged', async () => {
    const mdast = rootContainer([image(), image(true), caption()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([image(), image(true), caption()]));
  });
  test('figure with two images creates sub-figures', async () => {
    const mdast = rootContainer([image(), image()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([container([image()]), container([image()])]));
  });
  test('figure with two figures remains sub-figures', async () => {
    const mdast = rootContainer([container([image()]), container([image()])]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([container([image()]), container([image()])]));
  });
  test('figure with images, placeholder, and caption creates sub-figures', async () => {
    const mdast = rootContainer([image(true), image(), caption(), image()]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(
      rootContainer([container([image()]), container([image()]), image(true), caption()]),
    );
  });
  test('figure with paragraph creates caption', async () => {
    const mdast = rootContainer([image(true), image(), u('paragraph', [u('text', 'my caption')])]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([image(), image(true), caption()]));
  });
  test('figure with multiple paragraphs creates caption and legend', async () => {
    const mdast = rootContainer([
      image(true),
      image(),
      u('paragraph', [u('text', 'my caption')]),
      u('paragraph', [u('text', 'my legend')]),
      u('paragraph', [u('text', 'more legend')]),
    ]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(
      rootContainer([
        image(),
        image(true),
        caption(),
        u('legend', [
          u('paragraph', [u('text', 'my legend')]),
          u('paragraph', [u('text', 'more legend')]),
        ]),
      ]),
    );
  });
  test('figure with images on consecutive lines creates subfiures', async () => {
    const mdast = rootContainer([
      image(true),
      u('paragraph', [u('text', 'my caption')]),
      u('paragraph', [image(), u('text', '\n'), image(), u('text', '\n'), image()]),
      u('paragraph', [u('text', 'my legend')]),
    ]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(
      rootContainer([
        container([image()]),
        container([image()]),
        container([image()]),
        image(true),
        caption(),
        u('legend', [u('paragraph', [u('text', 'my legend')])]),
      ]),
    );
  });
  test('figure with noSubcontainers sorts without creating subcontainers', async () => {
    const mdast = rootContainer([
      image(true),
      image(),
      u('paragraph', [u('text', 'my caption')]),
      image(),
    ]);
    const fig = mdast.children[0]?.children?.[0];
    if (fig) fig.noSubcontainers = true;
    containerChildrenTransform(mdast, new VFile());
    const result = rootContainer([image(), image(), image(true), caption()]);
    const resultFig = result.children[0]?.children?.[0];
    if (resultFig) resultFig.noSubcontainers = true;
    expect(mdast).toEqual(result);
  });
  test('table container puts caption first and legend at end', async () => {
    const mdast = rootContainer([
      image(true),
      image(),
      image(),
      u('paragraph', [u('text', 'my caption')]),
      u('paragraph', [u('text', 'my legend')]),
      u('paragraph', [u('text', 'more legend')]),
    ]);
    const fig = mdast.children[0]?.children?.[0];
    if (fig) fig.kind = 'table';
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(
      u('root', [
        u('block', [
          container(
            [
              caption(),
              container([image()], 'table'),
              container([image()], 'table'),
              image(true),
              u('legend', [
                u('paragraph', [u('text', 'my legend')]),
                u('paragraph', [u('text', 'more legend')]),
              ]),
            ],
            'table',
          ),
        ]),
      ]),
    );
  });
  test.each([
    ['table', table],
    ['figure', image],
    ['code', () => u('code', { value: 'literal' })],
  ])('%s container with included content is the same as inline content', async (kind, content) => {
    const mdast = rootContainer([caption(), include([content()])], kind);
    const inline = rootContainer([caption(), content()], kind);
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    containerChildrenTransform(inline, new VFile());
    expect(mdast).toEqual(inline);
    expect(file.messages).toHaveLength(0);
  });
  test('nested includes supply content, caption, and legend', async () => {
    const mdast = rootContainer(
      [
        include([
          u('paragraph', [u('text', 'my caption')]),
          include([table()]),
          u('paragraph', [u('text', 'my legend')]),
        ]),
      ],
      'table',
    );
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    expect(mdast).toEqual(
      rootContainer(
        [caption(), table(), u('legend', [u('paragraph', [u('text', 'my legend')])])],
        'table',
      ),
    );
    expect(file.messages).toHaveLength(0);
  });
  test('include with multiple images creates sub-figures', async () => {
    const mdast = rootContainer([
      include([u('paragraph', [image(), u('text', '\n'), image()])]),
      caption(),
    ]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([container([image()]), container([image()]), caption()]));
  });
  test('include label moves to included content', async () => {
    const target = { label: 'My-Table', identifier: 'my-table', html_id: 'my-table' };
    const mdast = rootContainer([caption(), { ...include([table()]), ...target }], 'table');
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([caption(), { ...table(), ...target }], 'table'));
  });
  test('include label survives when an image is lifted out of its paragraph', () => {
    const target = { label: 'photo', identifier: 'photo', html_id: 'photo' };
    const mdast = rootContainer([{ ...include([u('paragraph', [image()])]), ...target }]);
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([{ ...image(), ...target }]));
  });
  test('include label does not replace label of included content', async () => {
    const labeled = { ...table(), label: 'inner', identifier: 'inner' };
    const mdast = rootContainer(
      [caption(), { ...include([{ ...labeled }]), label: 'outer', identifier: 'outer' }],
      'table',
    );
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(rootContainer([caption(), labeled], 'table'));
  });
  test.each([
    ['unloaded', undefined],
    ['empty', []],
  ])('%s include is not valid container content', async (_, children) => {
    const mdast = rootContainer([caption(), include(children)], 'table');
    const file = new VFile();
    containerChildrenTransform(mdast, file);
    expect(file.messages.map((m) => m.message)).toEqual([
      expect.stringContaining('container of kind table contains no valid content'),
    ]);
  });
  test('include outside of container is unchanged', async () => {
    const mdast = u('root', [u('block', [include([table()])])]) as GenericParent;
    containerChildrenTransform(mdast, new VFile());
    expect(mdast).toEqual(u('root', [u('block', [include([table()])])]));
  });
});
