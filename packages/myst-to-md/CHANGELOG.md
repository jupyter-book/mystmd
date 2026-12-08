# myst-to-md

## 1.1.1

### Patch Changes

- b576368: Add a `height` option to the `{iframe}` directive.
- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1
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

## 1.0.18

### Patch Changes

- 5c0347d: Use vitest for the test runner
- 138805c: Fix test invocation
- Updated dependencies [d258a30]
- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-frontmatter@1.10.2
  - myst-common@1.10.2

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

## 1.0.16

### Patch Changes

- a85b321: Update to package dependencies and typescript
- Updated dependencies [df8bbb0]
- Updated dependencies [c736b16]
- Updated dependencies [6783dae]
  - myst-common@1.8.3
  - myst-frontmatter@1.8.3

## 1.0.15

### Patch Changes

- 67bc9b8d: Update static exports to hide hidden code cells and blocks.
- c5e51589: Do not write out alt text for markdown export when it is auto generated.
- a11731a1: Add iframes and directives to markdown export
- 3950dcaa: Do not have code block options exported when they are null
- 7d6dff27: do not write out implicit references for titles
- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
- Updated dependencies [6f6032b7]
  - myst-common@1.7.6
  - myst-frontmatter@1.7.6

## 1.0.14

### Patch Changes

- ce3c11c: Update inter-version deps

## 1.0.13

### Patch Changes

- 64a33837: Consume new license simplification function
- Updated dependencies [3c65de0]
- Updated dependencies [64a33837]
- Updated dependencies [3c65de0]
  - myst-frontmatter@1.7.1
  - myst-common@1.7.1

## 1.0.12

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-frontmatter@1.5.1
  - myst-common@1.5.1

## 1.0.11

### Patch Changes

- 69457615: Update dependencies
- Updated dependencies [e0cd47e3]
  - myst-common@1.3.0
  - myst-frontmatter@1.3.0

## 1.0.10

### Patch Changes

- 6354420: Update versions of myst packages

## 1.0.9

### Patch Changes

- 5737951e: Remove hidden blocks for rendered outputs.
  - myst-common@1.1.10
  - myst-frontmatter@1.1.10

## 1.0.8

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

## 1.0.7

### Patch Changes

- b74fb3c1: Add ruleIds to all errors/warnings across myst-cli
- Updated dependencies [d35e02bc]
- Updated dependencies [b74fb3c1]
- Updated dependencies [ed7b430f]
- Updated dependencies [239ae762]
- Updated dependencies [b74fb3c1]
- Updated dependencies [86c78957]
- Updated dependencies [d35e02bc]
- Updated dependencies [d35e02bc]
- Updated dependencies [99659250]
  - myst-common@1.1.7
  - myst-frontmatter@1.1.7

## 1.0.6

### Patch Changes

- 7752cb70: Bump dependency versions
- Updated dependencies [7752cb70]
- Updated dependencies [ba0441a0]
  - myst-common@1.1.5
  - myst-frontmatter@1.1.5

## 1.0.5

### Patch Changes

- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies [44ff6917]
- Updated dependencies
  - myst-common@1.1.0
  - myst-frontmatter@1.1.0

## 1.0.4

### Patch Changes

- 7b72b097: Support placeholder images in figures
- Updated dependencies [7b72b097]
  - myst-common@1.0.4

## 1.0.3

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-frontmatter@1.0.2
  - myst-common@1.0.2

## 1.0.2

### Patch Changes

- 3b32538b: Incorporate myst-to-md into CLI, making md an export target
- Updated dependencies [2c19d72c]
- Updated dependencies [3b32538b]
  - myst-frontmatter@1.0.1

## 1.0.1

### Patch Changes

- Previous version on npm

## 1.0.0

### Major Changes

- 00c05fe9: Migrate to ESM modules

## 0.0.8

### Patch Changes

- Updated dependencies [97518ca3]
- Updated dependencies [f97d4d50]
  - myst-frontmatter@0.0.14

## 0.0.7

### Patch Changes

- Updated dependencies [79e24fd7]
  - myst-common@0.0.17

## 0.0.6

### Patch Changes

- Updated dependencies [8b1f65d9]
  - myst-frontmatter@0.0.13

## 0.0.5

### Patch Changes

- Updated dependencies [caf45cd1]
  - myst-frontmatter@0.0.12

## 0.0.4

### Patch Changes

- Updated dependencies [039a49a3]
- Updated dependencies [d28b5e9d]
  - myst-frontmatter@0.0.11
  - myst-common@0.0.16

## 0.0.3

### Patch Changes

- Updated dependencies [c832b38e]
- Updated dependencies [c832b38e]
  - myst-frontmatter@0.0.10
  - myst-common@0.0.15

## 0.0.2

### Patch Changes

- 1d4c8ed7: New package for writing markdown: myst-to-md
