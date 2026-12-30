import AdmZip from 'adm-zip';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ElementCompact } from 'xml-js';
import { xml2js } from 'xml-js';
import { Session } from '../../session';
import { createTempFolder } from '../../utils/createTempFolder';
import { build } from '../build';
import { clean } from '../clean';

vi.mock('latest-version', () => ({ default: async () => '1.0.0' }));

describe('EPUB export', () => {
  let folder: string;
  let config: string;
  let output: string;

  beforeEach(() => {
    folder = createTempFolder();
    config = path.join(folder, 'myst.yml');
    output = path.join(folder, 'book.epub');
    fs.writeFileSync(
      config,
      `version: 1
project:
  title: Trees & shrubs
  authors: [Ada Lovelace]
  toc:
    - file: intro.md
      title: Intro & overview
    - title: Part I
      children:
        - file: oak.md
  exports:
    - format: epub
      output: book.epub
      language: en-GB
`,
    );
    fs.writeFileSync(
      path.join(folder, 'intro.md'),
      `# Introduction

[Next](oak.md#leaf) and [outside](https://example.org/).

![A < B](leaf.svg)
`,
    );
    fs.writeFileSync(
      path.join(folder, 'oak.md'),
      `# Oak

(leaf)=
## Leaves

[Back](intro.md). A formula $a^2$ and a note.[^note]

[^note]: Footnote text.

![Leaf](leaf.svg)

% ----
`,
    );
    fs.writeFileSync(path.join(folder, 'leaf.svg'), '<svg xmlns="http://www.w3.org/2000/svg"/>');
  });

  afterEach(() => {
    fs.rmSync(folder, { recursive: true, force: true });
  });

  it('packages the index and chapters in TOC order with local links, math and shared images', async () => {
    await build(new Session(), [config], { epub: true, throwOnFailure: true });
    const zip = new AdmZip(output);
    const [mimetype] = zip.getEntries();
    expect(mimetype.entryName).toBe('mimetype');
    expect(mimetype.header.method).toBe(0);
    expect(zip.readAsText(mimetype)).toBe('application/epub+zip');
    const readXml = (file: string) =>
      xml2js(zip.readAsText(file), { compact: true }) as ElementCompact;
    const container = readXml('META-INF/container.xml');
    const opf = container.container.rootfiles.rootfile._attributes['full-path'];
    const { metadata, manifest, spine } = readXml(opf).package;
    expect(metadata['dc:title']._text).toBe('Trees & shrubs');
    expect(metadata['dc:creator']._text).toBe('Ada Lovelace');
    expect(metadata['dc:language']._text).toBe('en-GB');
    expect(spine.itemref).toEqual([
      { _attributes: { idref: 'chapter-1' } },
      { _attributes: { idref: 'chapter-2' } },
    ]);
    const items = (manifest.item as ElementCompact[]).map((item) => item._attributes!);
    expect(items).toContainEqual(
      expect.objectContaining({ id: 'chapter-2', properties: 'mathml' }),
    );
    expect(items.filter((item) => item['media-type'] === 'image/svg+xml')).toHaveLength(1);
    for (const { href } of items) {
      const content = zip.readAsText(path.posix.join(path.posix.dirname(opf), String(href)));
      expect(content).toBeTruthy();
      expect(() => xml2js(content)).not.toThrow();
    }
    const nav = zip.readAsText('EPUB/nav.xhtml');
    expect(nav).toContain('<a href="chapter-1.xhtml">Intro &amp; overview</a>');
    expect(nav).toContain('<span>Part I</span><ol><li><a href="chapter-2.xhtml">Oak</a>');
    const intro = zip.readAsText('EPUB/chapter-1.xhtml');
    expect(intro).toContain('href="chapter-2.xhtml#leaf"');
    expect(intro).toContain('href="https://example.org/"');
    expect(intro).toContain('src="images/image-1.svg"');
    const chapter = zip.readAsText('EPUB/chapter-2.xhtml');
    expect(chapter).toContain('id="leaf"');
    expect(chapter).toContain('href="chapter-1.xhtml"');
    expect(chapter).toContain('Footnote text.');
    expect(chapter).toContain('<math xmlns="http://www.w3.org/1998/Math/MathML">');
  });

  it('rejects invalid language tags before writing the book', async () => {
    const invalid = fs.readFileSync(config, 'utf8').replace('en-GB', 'not a tag');
    fs.writeFileSync(config, invalid);
    await expect(
      build(new Session(), [config], { epub: true, throwOnFailure: true }),
    ).rejects.toThrow('Invalid EPUB language tag');
    expect(fs.existsSync(output)).toBe(false);
  });

  it('cleans only the selected EPUB output', async () => {
    const keep = path.join(folder, '_build', 'exports', 'other.pdf');
    fs.mkdirSync(path.dirname(keep), { recursive: true });
    fs.writeFileSync(keep, 'keep');
    fs.writeFileSync(output, 'old');
    await clean(new Session(), [config], { epub: true, yes: true });
    expect(fs.existsSync(output)).toBe(false);
    expect(fs.existsSync(keep)).toBe(true);
  });
});
