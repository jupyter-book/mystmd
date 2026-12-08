# myst-to-docx

## 1.1.1

### Patch Changes

- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1
  - myst-spec-ext@1.13.1
  - myst-frontmatter@1.13.1

## 1.1.0

### Minor Changes

- fe3a7d4: Upgrade to `unified@11`, `vfile@6`, `@types/mdast@4`, `@types/unist@3` and the current majors of the unist, mdast and hast utilities.
  
  Changes visible to users and plugin authors:
  
  - Cross-reference and caption text filled from templates is now a single text node in the site JSON (e.g. `"Figure 1:"` instead of `"Figure "`, `"1"` and `":"`). Rendered output is unchanged.
  - TypeScript plugins and libraries now see the `unified@11` and `@types/unist@3` types. `utils.select` in the plugin API still returns `null` when nothing matches, but plugins calling `unist-util-select` directly now get `undefined`.
  - `TransformSpec.plugin` is typed as a `GenericParent` transformer, which may be async. `MessageInfo.node` and `toText` accept any node, and `forcedRemove` is now exported from `myst-common`.
  - `myst-to-html` exports `htmlToMdast` and `createMdastNode`, the HTML to mdast conversion shared with `myst-transforms`.

### Patch Changes

- 5a2b22e: Update eslint package metadata
- Updated dependencies [5a2b22e]
- Updated dependencies [fe3a7d4]
  - myst-common@1.12.0
  - myst-frontmatter@1.12.0
  - myst-spec@0.0.7
  - myst-spec-ext@1.12.0

## 1.0.18

### Patch Changes

- 5c0347d: Use vitest for the test runner
- 138805c: Fix test invocation
- Updated dependencies [d258a30]
- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-frontmatter@1.10.2
  - myst-common@1.10.2
  - myst-spec-ext@1.10.2

## 1.0.17

### Patch Changes

- 95aa76d: Update package metadata
- Updated dependencies [7fda16f]
- Updated dependencies [aba633a]
- Updated dependencies [d09d3e5]
- Updated dependencies [029025f]
- Updated dependencies [a540867]
- Updated dependencies [68ee310]
- Updated dependencies [95aa76d]
  - myst-common@1.10.1
  - myst-spec@0.0.6
  - myst-frontmatter@1.10.1
  - myst-spec-ext@1.10.1

## 1.0.16

### Patch Changes

- 8c82b34: Removing `@ts-expect` rules in favour of typed checks
- Updated dependencies [88d2136]
- Updated dependencies [d45faf3]
  - myst-common@1.9.3
  - myst-frontmatter@1.9.3
  - myst-spec-ext@1.9.3

## 1.0.15

### Patch Changes

- a85b321: Update to package dependencies and typescript
- Updated dependencies [df8bbb0]
- Updated dependencies [c736b16]
- Updated dependencies [6783dae]
  - myst-common@1.8.3
  - myst-frontmatter@1.8.3
  - myst-spec-ext@1.8.3

## 1.0.14

### Patch Changes

- 75bbb180: Change footnotes to use enumerator over number
- Updated dependencies [7448083f]
- Updated dependencies [75bbb180]
  - myst-frontmatter@1.7.9
  - myst-spec-ext@1.7.9
  - myst-common@1.7.9

## 1.0.13

### Patch Changes

- 67bc9b8d: Update static exports to hide hidden code cells and blocks.
- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
- Updated dependencies [6f6032b7]
  - myst-common@1.7.6
  - myst-frontmatter@1.7.6
  - myst-spec-ext@1.7.6

## 1.0.12

### Patch Changes

- ce3c11c: Update inter-version deps

## 1.0.11

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-frontmatter@1.5.1
  - myst-spec-ext@1.5.1
  - myst-common@1.5.1

## 1.0.10

### Patch Changes

- 69457615: Update dependencies
- e0cd47e3: Support new-page/page-break tags in tex/typst/docx
- Updated dependencies [3b008cbb]
- Updated dependencies [e0cd47e3]
- Updated dependencies [f656e572]
  - myst-spec-ext@1.3.0
  - myst-common@1.3.0
  - myst-frontmatter@1.3.0

## 1.0.9

### Patch Changes

- f78db0bf: Update myst-spec
- Updated dependencies [7596172]
- Updated dependencies [f78db0bf]
- Updated dependencies [7596172]
- Updated dependencies [7596172]
- Updated dependencies [7596172]
- Updated dependencies [7596172]
- Updated dependencies [7596172]
- Updated dependencies [9178a214]
- Updated dependencies [7596172]
- Updated dependencies [ffc1061f]
- Updated dependencies [aa335d74]
  - myst-frontmatter@1.1.22
  - myst-spec-ext@1.1.22
  - myst-common@1.1.22

## 1.0.8

### Patch Changes

- 6354420: Update versions of myst packages

## 1.0.7

### Patch Changes

- 5737951e: Remove hidden blocks for rendered outputs.
- Updated dependencies [5737951e]
  - myst-spec-ext@1.1.10
  - myst-common@1.1.10
  - myst-frontmatter@1.1.10

## 1.0.6

### Patch Changes

- 8b7b5fe6: Update dependencies
- Updated dependencies [6d0e4e3f]
- Updated dependencies [09db3e25]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [651dd773]
- Updated dependencies [aecf6164]
- Updated dependencies [3d2fe87e]
- Updated dependencies [3be5a920]
- Updated dependencies [09db3e25]
- Updated dependencies [8b7b5fe6]
  - myst-common@1.1.9
  - myst-frontmatter@1.1.9
  - myst-spec-ext@1.1.9

## 1.0.5

### Patch Changes

- b74fb3c1: Add ruleIds to all errors/warnings across myst-cli
- Updated dependencies [d35e02bc]
- Updated dependencies [b74fb3c1]
- Updated dependencies [ed7b430f]
- Updated dependencies [4183c05c]
- Updated dependencies [392ba779]
- Updated dependencies [757f1fe4]
- Updated dependencies [239ae762]
- Updated dependencies [b74fb3c1]
- Updated dependencies [86c78957]
- Updated dependencies [60cf9a53]
- Updated dependencies [d35e02bc]
- Updated dependencies [d35e02bc]
- Updated dependencies [99659250]
  - myst-common@1.1.7
  - myst-spec-ext@1.1.7
  - myst-frontmatter@1.1.7

## 1.0.4

### Patch Changes

- 7752cb70: Bump dependency versions
- Updated dependencies [7752cb70]
- Updated dependencies [ba0441a0]
  - myst-common@1.1.5
  - myst-frontmatter@1.1.5
  - myst-spec-ext@1.1.5

## 1.0.3

### Patch Changes

- 24c0aae7: Move from Root in mdast to `GenericParent` to relax types
- Updated dependencies [2696fada]
- Updated dependencies [24c0aae7]
- Updated dependencies [d873b941]
  - myst-frontmatter@1.1.2
  - myst-common@1.1.2
  - myst-spec-ext@1.1.2

## 1.0.2

### Patch Changes

- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies [44ff6917]
- Updated dependencies
  - myst-common@1.1.0
  - myst-frontmatter@1.1.0
  - myst-spec-ext@1.1.0

## 1.0.1

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-frontmatter@1.0.2
  - myst-spec-ext@1.0.2
  - myst-common@1.0.2

## 1.0.0

### Major Changes

- 00c05fe9: Migrate to ESM modules

### Patch Changes

- Updated dependencies [00c05fe9]
  - myst-spec-ext@1.0.0

## 0.0.24

### Patch Changes

- Updated dependencies [97518ca3]
- Updated dependencies [f97d4d50]
  - myst-frontmatter@0.0.14

## 0.0.23

### Patch Changes

- Updated dependencies [79e24fd7]
- Updated dependencies [b2ac9d13]
  - myst-common@0.0.17
  - myst-spec-ext@0.0.12

## 0.0.22

### Patch Changes

- Updated dependencies [8b1f65d9]
- Updated dependencies [79743342]
- Updated dependencies [685bbe58]
- Updated dependencies [3da85094]
  - myst-frontmatter@0.0.13
  - myst-spec-ext@0.0.11

## 0.0.21

### Patch Changes

- Updated dependencies [caf45cd1]
  - myst-frontmatter@0.0.12

## 0.0.20

### Patch Changes

- Updated dependencies [039a49a3]
- Updated dependencies [d28b5e9d]
  - myst-frontmatter@0.0.11
  - myst-common@0.0.16

## 0.0.19

### Patch Changes

- Updated dependencies [c832b38e]
- Updated dependencies [0ab667e5]
- Updated dependencies [c832b38e]
  - myst-frontmatter@0.0.10
  - myst-spec-ext@0.0.10
  - myst-common@0.0.15

## 0.0.18

### Patch Changes

- Updated dependencies [45ecdf86]
  - myst-spec-ext@0.0.9

## 0.0.17

### Patch Changes

- Updated dependencies [833be5a9]
  - myst-spec-ext@0.0.8

## 0.0.16

### Patch Changes

- a353dba6: Support myst 'comment' node in docx/html/jats
- 9fcf25a9: Add citation nodes to myst-spec-ext
- Updated dependencies [9fcf25a9]
  - myst-spec-ext@0.0.7

## 0.0.15

### Patch Changes

- Updated dependencies [ccd1d5ee]
  - myst-frontmatter@0.0.9

## 0.0.14

### Patch Changes

- Updated dependencies [9105d991]
  - myst-common@0.0.14

## 0.0.13

### Patch Changes

- Updated dependencies [e443ad2a]
  - myst-spec-ext@0.0.6

## 0.0.12

### Patch Changes

- Updated dependencies
  - myst-common@0.0.13

## 0.0.11

### Patch Changes

- Updated dependencies [987c1053]
  - myst-spec-ext@0.0.5

## 0.0.10

### Patch Changes

- Updated dependencies [9f9954d2]
  - myst-frontmatter@0.0.8

## 0.0.9

### Patch Changes

- 93fcaf3a: Support `include` node in myst-to-docx and myst-to-tex

## 0.0.8

### Patch Changes

- 2f268d18: Embeded content from other pages resolves on single page PDF/docx export

## 0.0.7

### Patch Changes

- Updated dependencies [e1a2407f]
  - myst-frontmatter@0.0.7

## 0.0.6

### Patch Changes

- 61aa0d60: Improve random string ID generation for word
- Updated dependencies [f0d2da60]
- Updated dependencies [c27a0587]
- Updated dependencies [3769a662]
- Updated dependencies [5436ab41]
- Updated dependencies [0aff6dc1]
- Updated dependencies [5436ab41]
- Updated dependencies [160e954f]
- Updated dependencies [8b779cf7]
- Updated dependencies [770bb8da]
  - myst-spec-ext@0.0.4
  - myst-frontmatter@0.0.6

## 0.0.5

### Patch Changes

- 27388448: Update packages to unstarred versions
- Updated dependencies [27388448]
  - myst-common@0.0.12
  - myst-spec-ext@0.0.3

## 0.0.4

### Patch Changes

- fced5986: Migrate to myst-spec-ext types to centralize additions to the spec.
- Updated dependencies [73db6da8]
- Updated dependencies [fa50bba2]
  - myst-common@0.0.6
  - myst-spec-ext@0.0.2

## 0.0.3

### Patch Changes

- 184ad9f9: Move to https://github.com/jupyter-book/mystmd
- 0b2298fd: Add admonitions to docx
- Updated dependencies [184ad9f9]
- Updated dependencies [615c1441]
- Updated dependencies [3fba7cb7]
  - myst-common@0.0.5
  - myst-frontmatter@0.0.3

## 0.0.2

### Patch Changes

- 286e24d: DocX improvements, including block, definitionList, definitionTerm, definitionDescription, math, inlineMath, crossReference, container, caption, and captionNumber.
- c268ff6: Footnotes in docx
- 6c0d639: Tables for docx
