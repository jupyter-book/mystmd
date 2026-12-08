# myst-to-html

## 1.8.2

### Patch Changes

- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1

## 1.8.1

### Patch Changes

- 6586c19: Restore comment node parsing
- myst-common@1.13.0

## 1.8.0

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
  - myst-spec@0.0.7

## 1.7.5

### Patch Changes

- 28809c7: Write unhandled directives that have no body. An unknown directive with no body has no `value`, and HTML output failed with a `TypeError`.
- 5c0347d: Use vitest for the test runner
- 138805c: Fix test invocation
- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-common@1.10.2

## 1.7.4

### Patch Changes

- 7fda16f: Switch to ipynb build cache
- 0b0ba90: Support cell IDs from Jupyter Notebooks
- 95aa76d: Update package metadata
- Updated dependencies [7fda16f]
- Updated dependencies [029025f]
- Updated dependencies [a540867]
- Updated dependencies [95aa76d]
  - myst-common@1.10.1
  - myst-spec@0.0.6

## 1.7.3

### Patch Changes

- myst-common@1.10.0

## 1.7.2

## 1.7.1

## 1.7.0

### Patch Changes

- Updated dependencies [7b989d4]
  - myst-common@1.9.5

## 1.6.5

## 1.6.4

### Patch Changes

- myst-common@1.9.4

## 1.6.3

### Patch Changes

- myst-common@1.9.2

## 1.6.2

### Patch Changes

- Updated dependencies [a742dda]
- Updated dependencies [c2d895a]
  - myst-common@1.9.1

## 1.6.1

### Patch Changes

- Updated dependencies [30acc57]
  - myst-common@1.9.0

## 1.6.0

### Patch Changes

- cd8ee79: Update MarkdownIt to 13 for all dependencies, add types to dependencieswq
  - myst-common@1.8.4

## 1.5.17

### Patch Changes

- Updated dependencies [df8bbb0]
- Updated dependencies [c736b16]
  - myst-common@1.8.3

## 1.5.16

### Patch Changes

- myst-common@1.8.2

## 1.5.15

### Patch Changes

- myst-common@1.8.1

## 1.5.14

## 1.5.13

### Patch Changes

- myst-common@1.7.11

## 1.5.12

### Patch Changes

- myst-common@1.7.9

## 1.5.11

### Patch Changes

- myst-common@1.7.8

## 1.5.10

### Patch Changes

- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
  - myst-common@1.7.6

## 1.5.9

### Patch Changes

- a27bd886: Support keyboard nodes in HTML export

## 1.5.8

### Patch Changes

- myst-common@1.7.4

## 1.5.7

### Patch Changes

- ce3c11c: Update inter-version deps

## 1.5.6

## 1.5.5

### Patch Changes

- Updated dependencies [8ba7b73a]
  - myst-common@1.6.0

## 1.5.4

### Patch Changes

- myst-common@1.5.4

## 1.5.3

### Patch Changes

- myst-common@1.5.3

## 1.5.2

### Patch Changes

- Updated dependencies [134598fd]
- Updated dependencies [3fd53be8]
  - myst-common@1.5.2

## 1.5.1

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-common@1.5.1

## 1.5.0

### Patch Changes

- Updated dependencies [0576d5ad]
  - myst-common@1.5.0

## 1.4.4

### Patch Changes

- myst-common@1.4.5

## 1.4.3

### Patch Changes

- 9e311c38: Switch to structuredClone
- Updated dependencies [9e311c38]
  - myst-common@1.4.2

## 1.4.2

## 1.4.1

## 1.4.0

### Patch Changes

- Updated dependencies [e0cd47e3]
  - myst-common@1.3.0

## 1.3.0

### Patch Changes

- Updated dependencies [2c4e3057]
- Updated dependencies [9271361]
  - myst-common@1.2.0

## 1.2.3

### Patch Changes

- myst-common@1.1.35

## 1.2.2

### Patch Changes

- Updated dependencies [5aa3ea2f]
- Updated dependencies [5aa3ea2f]
  - myst-common@1.1.34

## 1.2.1

### Patch Changes

- Updated dependencies [bba5baf9]
- Updated dependencies [117d6008]
- Updated dependencies [ebe65816]
- Updated dependencies [20108545]
- Updated dependencies [117d6008]
  - myst-common@1.1.32

## 1.2.0

### Patch Changes

- Updated dependencies [1880a465]
- Updated dependencies [22c5fff]
  - myst-common@1.1.31

## 1.1.0

### Patch Changes

- myst-common@1.1.30

## 1.0.24

### Patch Changes

- myst-common@1.1.29

## 1.0.23

### Patch Changes

- Updated dependencies [3c9d9962]
- Updated dependencies [cff47b14]
- Updated dependencies [cff47b14]
  - myst-common@1.1.28

## 1.0.22

### Patch Changes

- f78db0bf: Move to `math-display` and `math-inline` for class names to match remark.
- f78db0bf: Update myst-spec
- Updated dependencies [f78db0bf]
  - myst-common@1.1.22

## 1.0.21

### Patch Changes

- myst-common@1.1.21

## 1.0.20

### Patch Changes

- 6354420: Update versions of myst packages

## 1.0.19

## 1.0.18

### Patch Changes

- myst-common@1.1.18

## 1.0.17

### Patch Changes

- Updated dependencies [ecc6b812]
  - myst-common@1.1.17

## 1.0.16

### Patch Changes

- Updated dependencies [81a47ef5]
  - myst-common@1.1.15

## 1.0.15

### Patch Changes

- Updated dependencies [adb9121]
- Updated dependencies [d9953976]
  - myst-common@1.1.14

## 1.0.14

### Patch Changes

- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
  - myst-common@1.1.13

## 1.0.13

### Patch Changes

- Updated dependencies [4534f995]
  - myst-common@1.1.12

## 1.0.12

## 1.0.11

## 1.0.10

### Patch Changes

- 8b7b5fe6: Update dependencies
- Updated dependencies [6d0e4e3f]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [8b7b5fe6]
  - myst-common@1.1.9

## 1.0.9

### Patch Changes

- 9a9b3953: 📦 Update types for hast updates

## 1.0.8

### Patch Changes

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

## 1.0.7

### Patch Changes

- 7752cb70: Bump dependency versions
- 7752cb70: Handle html nodes
- Updated dependencies [7752cb70]
  - myst-common@1.1.5

## 1.0.6

### Patch Changes

- 24c0aae7: Move from Root in mdast to `GenericParent` to relax types
- Updated dependencies [24c0aae7]
- Updated dependencies [fee1eea5]
- Updated dependencies [30da1dab]
- Updated dependencies [2960da05]
  - myst-transforms@1.1.0
  - myst-common@1.1.2

## 1.0.5

### Patch Changes

- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies
- Updated dependencies [50fddc70]
  - myst-common@1.1.0
  - myst-transforms@1.0.5

## 1.0.4

### Patch Changes

- Updated dependencies [1a191c89]
- Updated dependencies [7b72b097]
  - myst-transforms@1.0.4
  - myst-common@1.0.4

## 1.0.3

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-transforms@1.0.3
  - myst-common@1.0.2

## 1.0.2

### Patch Changes

- Updated dependencies [714b594f]
  - myst-transforms@1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- 00c05fe9: Migrate to ESM modules

### Patch Changes

- Updated dependencies [00c05fe9]
  - myst-transforms@1.0.0

## 0.0.32

### Patch Changes

- Updated dependencies [de66ba19]
- Updated dependencies [f97d4d50]
- Updated dependencies [de66ba19]
  - myst-transforms@0.0.32

## 0.0.31

### Patch Changes

- Updated dependencies [a7584e27]
- Updated dependencies [e98f86a6]
- Updated dependencies [71e91665]
- Updated dependencies [bb019ae9]
  - myst-transforms@0.0.31

## 0.0.30

### Patch Changes

- Updated dependencies [034ce741]
- Updated dependencies [ce8932e0]
  - myst-transforms@0.0.30

## 0.0.29

### Patch Changes

- Updated dependencies [78b7232e]
- Updated dependencies [79e24fd7]
  - myst-transforms@0.0.29
  - myst-common@0.0.17

## 0.0.28

### Patch Changes

- Updated dependencies [96018fec]
  - myst-transforms@0.0.28

## 0.0.27

### Patch Changes

- Updated dependencies [09a34b20]
- Updated dependencies [3da85094]
  - myst-transforms@0.0.27

## 0.0.26

### Patch Changes

- Updated dependencies [3a42cd9e]
  - myst-transforms@0.0.26

## 0.0.25

### Patch Changes

- Updated dependencies [d28b5e9d]
  - myst-common@0.0.16
  - myst-transforms@0.0.25

## 0.0.24

### Patch Changes

- Updated dependencies [c832b38e]
  - myst-common@0.0.15
  - myst-transforms@0.0.24

## 0.0.23

### Patch Changes

- Updated dependencies [5fc02589]
  - myst-transforms@0.0.23

## 0.0.22

### Patch Changes

- Updated dependencies [78b30547]
- Updated dependencies [794fbc80]
  - myst-transforms@0.0.22

## 0.0.21

### Patch Changes

- a353dba6: Support myst 'comment' node in docx/html/jats
- Updated dependencies [efe55199]
  - myst-transforms@0.0.21

## 0.0.20

### Patch Changes

- Updated dependencies [f227a9e2]
- Updated dependencies [f227a9e2]
- Updated dependencies [f227a9e2]
- Updated dependencies [f227a9e2]
  - myst-transforms@0.0.20

## 0.0.19

### Patch Changes

- 64614b84: Add rehype-stringify as a dependency
- 64614b84: Add mystToHtml utility
- Updated dependencies [9105d991]
  - myst-common@0.0.14
  - myst-transforms@0.0.19

## 0.0.18

### Patch Changes

- Updated dependencies [78bb237e]
- Updated dependencies [a9f5bf70]
  - myst-transforms@0.0.18

## 0.0.17

### Patch Changes

- Updated dependencies
  - myst-common@0.0.13
  - myst-transforms@0.0.17

## 0.0.16

### Patch Changes

- a22fafa0: New myst-to-html package for html transformations previously contained in mystjs
- Updated dependencies [ea89d8b2]
- Updated dependencies [a2a7044b]
  - myst-transforms@0.0.16
