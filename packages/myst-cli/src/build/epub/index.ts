import AdmZip from 'adm-zip';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { lookup } from 'mime-types';
import { tic, writeFileToFolder } from 'myst-cli-utils';
import type { ExportArticle } from 'myst-frontmatter';
import {
  articlesWithFile,
  FRONTMATTER_ALIASES,
  PAGE_FRONTMATTER_KEYS,
  validateProjectFrontmatter,
} from 'myst-frontmatter';
import { filterKeys } from 'simple-validators';
import { VFile } from 'vfile';
import { frontmatterValidationOpts } from '../../frontmatter.js';
import { finalizeMdast } from '../../process/mdast.js';
import type { ISession } from '../../session/types.js';
import { selectors } from '../../store/index.js';
import { createTempFolder } from '../../utils/createTempFolder.js';
import { fileTitle } from '../../utils/fileInfo.js';
import { logMessagesFromVFile } from '../../utils/logging.js';
import { ImageExtensions } from '../../utils/resolveExtension.js';
import type { ExportFnOptions, ExportWithOutput } from '../types.js';
import { cleanOutput } from '../utils/cleanOutput.js';
import { getFileContent } from '../utils/getFileContent.js';
import { escapeXml, renderChapter, xhtml } from './xhtml.js';

const EPUB_IMAGES = [
  ImageExtensions.png,
  ImageExtensions.jpg,
  ImageExtensions.jpeg,
  ImageExtensions.gif,
  ImageExtensions.svg,
  ImageExtensions.webp,
];

function epubLanguage(language: unknown = 'en') {
  if (typeof language !== 'string') throw new Error('EPUB language must be a language tag');
  try {
    return new Intl.Locale(language).toString();
  } catch (error) {
    throw new Error(`Invalid EPUB language tag "${language}"`, { cause: error });
  }
}

type Chapter = { id: string; title: string; href: string };

function navigation(articles: ExportArticle[], chapters: Chapter[]) {
  type Entry = { title: string; href?: string; children: Entry[]; level: number };
  const root: Entry = { title: '', children: [], level: -Infinity };
  const stack = [root];
  let index = 0;
  for (const article of articles) {
    if (article.url || (!article.file && !article.title)) continue;
    const level = article.level ?? (article.file ? 1 : 0);
    while (stack[stack.length - 1].level >= level) stack.pop();
    const chapter = article.file ? chapters[index++] : { title: article.title! };
    const entry = { ...chapter, level, children: [] };
    stack[stack.length - 1].children.push(entry);
    stack.push(entry);
  }
  function list(entries: Entry[]): string {
    const items = entries.map(({ title, href, children }) => {
      if (!href && !children.length) return '';
      const label = href
        ? `<a href="${href}">${escapeXml(title)}</a>`
        : `<span>${escapeXml(title)}</span>`;
      return `<li>${label}${children.length ? list(children) : ''}</li>`;
    });
    return `<ol>${items.join('\n')}</ol>`;
  }
  return `<nav epub:type="toc"><h1>Contents</h1>${list(root.children)}</nav>`;
}

export async function runEpubExport(
  session: ISession,
  sourceFile: string,
  exportOptions: ExportWithOutput,
  opts?: ExportFnOptions,
) {
  const toc = tic();
  const { output, articles } = exportOptions;
  const files = articlesWithFile(articles);
  if (!files.length) throw new Error('EPUB export requires at least one article');
  const pages = await getFileContent(
    session,
    files.map((article) => article.file),
    {
      ...opts,
      imageExtensions: EPUB_IMAGES,
      preFrontmatters: files.map((article) =>
        filterKeys(article, [...PAGE_FRONTMATTER_KEYS, ...Object.keys(FRONTMATTER_ALIASES)]),
      ),
    },
  );
  const state = session.store.getState();
  const isBook = pages.length > 1 || sourceFile === selectors.selectCurrentProjectFile(state);
  const project = isBook
    ? selectors.selectLocalProjectConfig(state, opts?.projectPath ?? '.')
    : undefined;
  const first = pages[0].frontmatter;
  const vfile = new VFile({ path: sourceFile });
  const overrides = validateProjectFrontmatter(
    filterKeys(exportOptions, ['title', 'author', 'authors', 'doi']),
    frontmatterValidationOpts(vfile),
  );
  logMessagesFromVFile(session, vfile);
  const title = overrides.title || project?.title || first.title || fileTitle(pages[0].file);
  const authors = overrides.authors ?? project?.authors ?? first.authors ?? [];
  const language = epubLanguage(exportOptions.language);
  const identifier =
    overrides.doi || project?.doi || project?.id || first.doi || `urn:uuid:${randomUUID()}`;

  const zip = new AdmZip(undefined, { noSort: true });
  // EPUB readers rely on the first ZIP entry being the uncompressed media type.
  zip.addFile('mimetype', Buffer.from('application/epub+zip'));
  zip.getEntry('mimetype')!.header.method = 0;
  zip.addFile(
    'META-INF/container.xml',
    Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="EPUB/package.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>`),
  );

  const manifest: string[] = [];
  const spine: string[] = [];
  const links = new Map<string, string>();
  const chapters = pages.map(({ file, frontmatter }, index) => {
    const id = `chapter-${index + 1}`;
    const href = `${id}.xhtml`;
    const { url } = selectors.selectFileInfo(state, file);
    if (url) links.set(url, href);
    return { id, href, title: frontmatter.title || fileTitle(file) };
  });

  const imageWriteFolder = createTempFolder(session);
  const images = new Map<string, string>();
  function addImage(src: string) {
    const existing = images.get(src);
    if (existing) return existing;
    const filename = path.basename(src);
    const ext = path.extname(filename).toLowerCase();
    // Only package supported images staged by finalizeMdast.
    if (src !== `images/${filename}` || !EPUB_IMAGES.includes(ext as ImageExtensions)) {
      throw new Error(`Unable to include image "${src}" in EPUB`);
    }
    const id = `image-${images.size + 1}`;
    const href = `images/${id}${ext}`;
    zip.addFile(`EPUB/${href}`, fs.readFileSync(path.join(imageWriteFolder, filename)));
    manifest.push(`<item id="${id}" href="${href}" media-type="${lookup(ext)}"/>`);
    images.set(src, href);
    return href;
  }
  try {
    for (const [index, page] of pages.entries()) {
      await finalizeMdast(session, page.mdast, page.frontmatter, page.file, {
        imageWriteFolder,
        imageAltOutputFolder: 'images/',
        imageExtensions: EPUB_IMAGES,
        simplifyFigures: true,
      });
      const { id, title: chapterTitle, href } = chapters[index];
      const heading = page.frontmatter.content_includes_title
        ? ''
        : `<h1>${escapeXml(chapterTitle)}</h1>`;
      const { body, math } = renderChapter(page, links, addImage);
      zip.addFile(`EPUB/${href}`, Buffer.from(xhtml(chapterTitle, language, heading + body)));
      manifest.push(
        `<item id="${id}" href="${href}" media-type="application/xhtml+xml"${math ? ' properties="mathml"' : ''}/>`,
      );
      spine.push(`<itemref idref="${id}"/>`);
    }
  } finally {
    fs.rmSync(imageWriteFolder, { recursive: true, force: true });
  }

  zip.addFile(
    'EPUB/nav.xhtml',
    Buffer.from(xhtml(title, language, navigation(articles, chapters))),
  );
  zip.addFile(
    'EPUB/package.opf',
    Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="book-id">${escapeXml(identifier)}</dc:identifier>
    <dc:title>${escapeXml(title)}</dc:title>
    <dc:language>${language}</dc:language>
    ${authors.map(({ name }) => (name ? `<dc:creator>${escapeXml(name)}</dc:creator>` : '')).join('\n    ')}
    <meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    ${manifest.join('\n    ')}
  </manifest>
  <spine>${spine.join('\n')}</spine>
</package>`),
  );
  if (opts?.clean) cleanOutput(session, output);
  writeFileToFolder(output, zip.toBuffer());
  session.log.info(toc(`Exported EPUB in %s to ${output}`));
  return { tempFolders: [] };
}
