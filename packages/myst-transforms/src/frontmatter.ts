import yaml from 'js-yaml';
import { fromHtml } from 'hast-util-from-html';
import { select } from 'unist-util-select';
import type { Block, Code, Heading } from 'myst-spec';
import type { GenericNode, GenericParent } from 'myst-common';
import { RuleId, fileError, forcedRemove, toText, fileWarn, normalizeLabel } from 'myst-common';
import { fillProjectFrontmatter } from 'myst-frontmatter';
import type { VFile } from 'vfile';
import { mystTargetsTransform } from './targets.js';
import { liftMystDirectivesAndRolesTransform } from './liftMystDirectivesAndRoles.js';

type Options = {
  /**
   * In many existing JupyterBooks, the first node is a label `(heading)=`
   * The `propagateTargets` option merges the target with the heading
   * so the title can be picked up by the frontmatter.
   */
  propagateTargets?: boolean;
  /**
   * `preFrontmatter` overrides frontmatter from the file. It must be taken
   * into account this early so title is not removed if preFrontmatter.title
   * is defined.
   */
  preFrontmatter?: Record<string, any>;
  /**
   * By default, if the page starts with an H1 heading and has no title in the
   * frontmatter, the heading will become the title and be removed.
   * If `keepTitleNode` is true, the heading will still become the title
   * but the node will not be removed.
   */
  keepTitleNode?: boolean;
};

/** Whether a raw HTML value holds only HTML comments, so it shows nothing on the page */
function isOnlyHtmlComments(value: string): boolean {
  if (!value.trimStart().startsWith('<!--')) return false;
  // Follow the source as well: the parser turns `<?php ?>` into a comment and drops stray tags
  let end = 0;
  for (const child of fromHtml(value, { fragment: true }).children) {
    const start = child.position?.start.offset;
    const childEnd = child.position?.end.offset;
    if (start !== end || childEnd === undefined) return false;
    const isWhitespace =
      child.type === 'text' && /^[ \t\n\f\r]*$/.test(value.slice(start, childEnd));
    const opensComment = child.type === 'comment' && value.startsWith('<!--', start);
    if (!isWhitespace && !opensComment) return false;
    end = childEnd;
  }
  // An unclosed comment runs to the end of the value, and the parser ends it one past that
  return end >= value.length;
}

function isComment(node?: GenericNode): boolean {
  return (
    node?.type === 'comment' || (node?.type === 'html' && isOnlyHtmlComments(node.value ?? ''))
  );
}

export function getFrontmatter(
  file: VFile,
  tree: GenericParent,
  opts: Options = { propagateTargets: true },
): { tree: GenericParent; frontmatter: Record<string, any>; identifiers: string[] } {
  if (opts.propagateTargets) {
    liftMystDirectivesAndRolesTransform(tree);
    mystTargetsTransform(tree, file);
  }
  const firstParent =
    (tree.children[0]?.type as any) === 'block' ? (tree.children[0] as any as Block) : tree;
  const firstNode = firstParent.children?.[0] as Code;
  const nextNonCommentNode = firstParent.children
    ?.slice(1)
    ?.find((child) => !isComment(child as GenericNode));
  let secondNode: Heading | undefined;
  if (nextNonCommentNode?.type === 'block') {
    secondNode = nextNonCommentNode?.children?.find((child) => !isComment(child as GenericNode)) as
      | Heading
      | undefined;
  } else {
    secondNode = nextNonCommentNode as Heading | undefined;
  }
  let frontmatter: Record<string, any> = {};
  const identifiers: string[] = [];
  const firstIsYaml = firstNode?.type === 'code' && firstNode?.lang === 'yaml';
  if (firstIsYaml) {
    try {
      frontmatter = (yaml.load(firstNode.value) as Record<string, any>) || {};
      (firstNode as any).type = '__delete__';
    } catch (err) {
      fileError(file, 'Invalid YAML frontmatter', {
        note: (err as Error).message,
        ruleId: RuleId.frontmatterIsYaml,
      });
    }
  }
  if (opts.preFrontmatter) {
    frontmatter = fillProjectFrontmatter(opts.preFrontmatter, frontmatter, {
      property: 'frontmatter',
      file: file.path,
      messages: {},
      errorLogFn: (message: string) => {
        fileError(file, message, { ruleId: RuleId.validPageFrontmatter });
      },
      warningLogFn: (message: string) => {
        fileWarn(file, message, { ruleId: RuleId.validPageFrontmatter });
      },
    });
  }
  if (frontmatter.content_includes_title != null) {
    fileWarn(file, `'frontmatter' cannot explicitly set: content_includes_title`, {
      ruleId: RuleId.validPageFrontmatter,
    });
    delete frontmatter.content_includes_title;
  }
  const titleNull = frontmatter.title === null;
  if (titleNull) delete frontmatter.title;
  const firstHeadingNode = select('heading', tree) as Heading;
  // If title is not defined, copy first header to title
  if (!frontmatter.title && firstHeadingNode) {
    const title = toText(firstHeadingNode.children);
    frontmatter.title = title;
    frontmatter.content_includes_title = true;
  }
  const firstIsComment = isComment(firstNode as GenericNode | undefined);
  const nextNode = firstIsYaml || firstIsComment ? secondNode : (firstNode as unknown as Heading);
  const nextNodeIsH1 = nextNode?.type === 'heading' && nextNode.depth === 1;
  // Explicitly handle the case of an H1 directly after the frontmatter
  if (nextNodeIsH1 && !titleNull) {
    const title = toText(nextNode.children);
    // Only remove the title if it is the same
    if (frontmatter.title && frontmatter.title === title && !opts.keepTitleNode) {
      (nextNode as any).type = '__delete__';
      frontmatter.content_includes_title = false;
      // If this has a label add it to the page identifiers for reference resolution
      if (nextNode.label) {
        const { identifier } = normalizeLabel(nextNode.label) ?? {};
        if (identifier) identifiers.push(identifier);
      }
    }
  }
  // Handles deleting the block if it is the only element in the block
  forcedRemove(tree, '__delete__');
  return { tree, frontmatter, identifiers };
}
