# myst-to-tex

## 1.1.2

### Patch Changes

- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1
  - myst-ext-proof@1.0.16
  - myst-spec-ext@1.13.1
  - myst-frontmatter@1.13.1

## 1.1.1

### Patch Changes

- 53b8387: Add support for small caps ({sc} role) in tex output
- Updated dependencies [4d1e858]
  - myst-frontmatter@1.13.0
  - myst-common@1.13.0
  - myst-spec-ext@1.13.0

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
  - myst-ext-proof@1.0.15
  - myst-frontmatter@1.12.0
  - myst-spec@0.0.7
  - myst-spec-ext@1.12.0

## 1.0.48

### Patch Changes

- 5c0347d: Use vitest for the test runner
- 138805c: Fix test invocation
- Updated dependencies [d258a30]
- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-frontmatter@1.10.2
  - myst-ext-proof@1.0.14
  - myst-common@1.10.2
  - myst-spec-ext@1.10.2

## 1.0.47

### Patch Changes

- 95aa76d: Update package metadata
- Updated dependencies [7fda16f]
- Updated dependencies [aba633a]
- Updated dependencies [d09d3e5]
- Updated dependencies [029025f]
- Updated dependencies [a540867]
- Updated dependencies [68ee310]
- Updated dependencies [95aa76d]
- Updated dependencies [403caed]
  - myst-common@1.10.1
  - myst-spec@0.0.6
  - myst-frontmatter@1.10.1
  - myst-ext-proof@1.0.13
  - myst-spec-ext@1.10.1

## 1.0.46

## 1.0.45

### Patch Changes

- 045953f: β Remove 'ß' mapping from utils
- Updated dependencies [045953f]
  - myst-frontmatter@1.9.4
  - myst-common@1.9.4
  - myst-spec-ext@1.9.4

## 1.0.44

### Patch Changes

- fe6080c: MyST-to-TeX: add support for checkboxes
- Updated dependencies [88d2136]
- Updated dependencies [d45faf3]
  - myst-common@1.9.3
  - myst-frontmatter@1.9.3
  - myst-spec-ext@1.9.3

## 1.0.43

### Patch Changes

- b8ed7ca: Paragraph after table without container
- Updated dependencies [2e6e81f]
  - myst-spec-ext@1.9.2
  - myst-common@1.9.2
  - myst-frontmatter@1.9.2

## 1.0.42

### Patch Changes

- 973db009e: Add `toc` node to render Table of Contents in Typst and LaTeX.

## 1.0.41

### Patch Changes

- 67bc9b8d: Update static exports to hide hidden code cells and blocks.
- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
- Updated dependencies [6f6032b7]
  - myst-common@1.7.6
  - myst-frontmatter@1.7.6
  - myst-spec-ext@1.7.6

## 1.0.40

## 1.0.39

### Patch Changes

- Updated dependencies [eb411d0b]
  - myst-spec-ext@1.7.4
  - myst-common@1.7.4
  - myst-frontmatter@1.7.4

## 1.0.38

### Patch Changes

- ce3c11c: Update inter-version deps
- Updated dependencies [ce3c11c]
  - myst-ext-proof@1.0.11

## 1.0.37

### Patch Changes

- 594a0f87: Top level AMS environments are not wrapped
- adb3c75a: Allow index entries on many more nodes for myst-to-tex
- Updated dependencies [760e411]
  - myst-frontmatter@1.6.1
  - myst-common@1.6.1
  - myst-spec-ext@1.6.1

## 1.0.36

### Patch Changes

- 822fd2d5: Ensure that AMS Math environments are only used if there is a single environment that encloses the entire math environment.

## 1.0.35

### Patch Changes

- Updated dependencies [85520edd]
- Updated dependencies [da224b78]
- Updated dependencies [4e880f3e]
- Updated dependencies [e2b74f4d]
  - myst-frontmatter@1.5.4
  - myst-spec-ext@1.5.4
  - myst-common@1.5.4

## 1.0.34

### Patch Changes

- 857c5acf: Add raw directives/roles for inserting tex/typst-specific content
- Updated dependencies [857c5acf]
- Updated dependencies [313b218]
  - myst-spec-ext@1.5.3
  - myst-frontmatter@1.5.3
  - myst-common@1.5.3

## 1.0.33

### Patch Changes

- 8b75342d: Fix handling of remove- for exports

## 1.0.32

### Patch Changes

- 134598fd: Support index in latex export
- Updated dependencies [134598fd]
- Updated dependencies [38a45645]
- Updated dependencies [3fd53be8]
  - myst-common@1.5.2
  - myst-frontmatter@1.5.2
  - myst-spec-ext@1.5.2

## 1.0.31

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-frontmatter@1.5.1
  - myst-ext-proof@1.0.10
  - myst-spec-ext@1.5.1
  - myst-common@1.5.1

## 1.0.30

### Patch Changes

- Updated dependencies [1e2092dc]
  - myst-common@1.4.7
  - myst-frontmatter@1.4.7
  - myst-spec-ext@1.4.7

## 1.0.29

### Patch Changes

- 65ade89: Consume new math structure
- Updated dependencies [65ade89]
- Updated dependencies [435c4329]
  - myst-frontmatter@1.4.4
  - myst-common@1.4.4
  - myst-spec-ext@1.4.4

## 1.0.28

### Patch Changes

- 8851eca7: Support `div` and `span` in typst and tex

## 1.0.27

### Patch Changes

- e0cd47e3: Support new-page/page-break tags in tex/typst/docx
- e0cd47e3: Support no-pdf, no-typst alongside no-tex
- Updated dependencies [3b008cbb]
- Updated dependencies [69457615]
- Updated dependencies [e0cd47e3]
- Updated dependencies [f656e572]
  - myst-spec-ext@1.3.0
  - myst-ext-proof@1.0.9
  - myst-common@1.3.0
  - myst-frontmatter@1.3.0

## 1.0.26

### Patch Changes

- Updated dependencies [2c4e3057]
- Updated dependencies [9271361]
  - myst-frontmatter@1.2.0
  - myst-common@1.2.0
  - myst-spec-ext@1.2.0

## 1.0.25

### Patch Changes

- Updated dependencies [5aa3ea2f]
- Updated dependencies [5aa3ea2f]
- Updated dependencies [c38cc28]
  - myst-common@1.1.34
  - myst-frontmatter@1.1.34
  - myst-spec-ext@1.1.34

## 1.0.24

### Patch Changes

- 20108545: Respect math node tightness
- Updated dependencies [bba5baf9]
- Updated dependencies [117d6008]
- Updated dependencies [ebe65816]
- Updated dependencies [20108545]
- Updated dependencies [6f0183de]
- Updated dependencies [62620a8d]
- Updated dependencies [62620a8d]
- Updated dependencies [62620a8d]
- Updated dependencies [ffb239a9]
- Updated dependencies [ffb239a9]
- Updated dependencies [bba5baf9]
- Updated dependencies [20108545]
- Updated dependencies [117d6008]
- Updated dependencies [62620a8d]
- Updated dependencies [bba5baf9]
  - myst-common@1.1.32
  - myst-spec-ext@1.1.32
  - myst-frontmatter@1.1.32

## 1.0.23

### Patch Changes

- 1b3c9e24: Properly handle AMS environments, and no longer wrap with equation environment.
- Updated dependencies [1880a465]
- Updated dependencies [22c5fff]
- Updated dependencies [1880a465]
  - myst-common@1.1.31
  - myst-frontmatter@1.1.31
  - myst-spec-ext@1.1.31

## 1.0.22

### Patch Changes

- Updated dependencies [3c9d9962]
- Updated dependencies [cff47b14]
- Updated dependencies [cff47b14]
  - myst-common@1.1.28
  - myst-spec-ext@1.1.28
  - myst-frontmatter@1.1.28

## 1.0.21

### Patch Changes

- aa877413: Notebook figures become tex figures, not code
- aa877413: Fix glossary tex rendering with no terms
- Updated dependencies [9cdd2044]
  - myst-common@1.1.26
  - myst-frontmatter@1.1.26
  - myst-spec-ext@1.1.26

## 1.0.20

### Patch Changes

- Updated dependencies [03db3a35]
  - myst-frontmatter@1.1.25
  - myst-common@1.1.25
  - myst-spec-ext@1.1.25

## 1.0.19

### Patch Changes

- Updated dependencies [d5416ff8]
  - myst-spec-ext@1.1.24
  - myst-common@1.1.24
  - myst-frontmatter@1.1.24

## 1.0.18

### Patch Changes

- Updated dependencies [50416784]
- Updated dependencies [50416784]
- Updated dependencies [01322e48]
  - myst-frontmatter@1.1.23
  - myst-spec-ext@1.1.23
  - myst-common@1.1.23

## 1.0.17

### Patch Changes

- 7596172: Pass heading depth through multi-page transform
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
  - myst-ext-proof@1.0.8
  - myst-spec-ext@1.1.22
  - myst-common@1.1.22

## 1.0.16

### Patch Changes

- 6354420: Update versions of myst packages
- Updated dependencies [6354420]
  - myst-ext-proof@1.0.7

## 1.0.15

### Patch Changes

- a58eddf2: Move beamer option to myst_to_tex settings
- Updated dependencies [a58eddf2]
  - myst-frontmatter@1.1.19
  - myst-common@1.1.19
  - myst-spec-ext@1.1.19

## 1.0.14

### Patch Changes

- 6693972b: Maintain preamble as structured data in myst-to-tex with funcitons to reconstruct later
- 2dfde615: Add breaklines option to minted output by default
- 2dfde615: Introduce mystToTex settings, including minted, listings, or verbatim
- c6ac8619: Add text subscript transforms for latex
- 9ff01e17: Improve caption handler for unnumbered captions
- Updated dependencies [6693972b]
- Updated dependencies [2dfde615]
- Updated dependencies [81a47ef5]
  - myst-frontmatter@1.1.15
  - myst-spec-ext@1.1.15
  - myst-common@1.1.15

## 1.0.13

### Patch Changes

- Updated dependencies [9410e8d]
- Updated dependencies [dd8249c5]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
  - myst-frontmatter@1.1.13
  - myst-common@1.1.13
  - myst-spec-ext@1.1.13

## 1.0.12

### Patch Changes

- 01a0625: Tidy newlines in tex output
- Updated dependencies [f15ec37b]
- Updated dependencies [4534f995]
- Updated dependencies [f15ec37b]
- Updated dependencies [f15ec37b]
  - myst-frontmatter@1.1.12
  - myst-common@1.1.12
  - myst-spec-ext@1.1.12

## 1.0.11

### Patch Changes

- 93b73d2: Add `full-width` to figure and table directives

## 1.0.10

### Patch Changes

- a8121e53: Exclude blocks with the "no-tex" tag
- b211cc59: Add spaces around tables without captions
- 6c34634a: Add ≥ and ≤ symbols
- 52da08ee: Do not write implicit headings to tex
- Updated dependencies [417efdc9]
- Updated dependencies [ebe096b7]
- Updated dependencies [207b2f0f]
- Updated dependencies [a7f830af]
- Updated dependencies [1574ff8]
  - myst-spec-ext@1.1.11
  - myst-frontmatter@1.1.11
  - myst-ext-proof@1.0.6
  - myst-common@1.1.11

## 1.0.9

### Patch Changes

- 5737951e: Remove hidden blocks for rendered outputs.
- Updated dependencies [5737951e]
  - myst-spec-ext@1.1.10
  - myst-common@1.1.10
  - myst-frontmatter@1.1.10

## 1.0.8

### Patch Changes

- 74d48372: Add more infinity symbols to recognized LaTeX parsing
  - ∞ ∝ ⧜ ⧝ ♾

- 51011604: Add corollary and proof to supported latex proof kinds
- fde21440: Add support for proofs in LaTeX
- 8fa5f438: Add star to know list of symbols
- 8b7b5fe6: Update dependencies
- Updated dependencies [6d0e4e3f]
- Updated dependencies [09db3e25]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [651dd773]
- Updated dependencies [aecf6164]
- Updated dependencies [fde21440]
- Updated dependencies [3d2fe87e]
- Updated dependencies [3be5a920]
- Updated dependencies [09db3e25]
- Updated dependencies [8b7b5fe6]
  - myst-common@1.1.9
  - myst-frontmatter@1.1.9
  - myst-ext-proof@1.0.5
  - myst-spec-ext@1.1.9

## 1.0.7

### Patch Changes

- e846cf4: Add support for abbreviations in LaTeX (acronyms)
- Updated dependencies [e846cf4]
  - myst-common@1.1.8
  - myst-frontmatter@1.1.8
  - myst-spec-ext@1.1.8

## 1.0.6

### Patch Changes

- b74fb3c1: Add ruleIds to all errors/warnings across myst-cli
- 99659250: Added support for glossaries and TEX/PDF export. Now it is possible to render glossaries in TeX and PDF documents.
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

## 1.0.5

### Patch Changes

- 7752cb70: Bump dependency versions
- Updated dependencies [7752cb70]
- Updated dependencies [ba0441a0]
  - myst-common@1.1.5
  - myst-frontmatter@1.1.5
  - myst-spec-ext@1.1.5

## 1.0.4

### Patch Changes

- d67d5f7a: Do nothing on footnoteDefinition for latex
- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies [44ff6917]
- Updated dependencies
  - myst-common@1.1.0
  - myst-frontmatter@1.1.0
  - myst-spec-ext@1.1.0

## 1.0.3

### Patch Changes

- 1320ad98: Clean up tex errors associated with legends and empty outputs

## 1.0.2

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-frontmatter@1.0.2
  - myst-spec-ext@1.0.2
  - myst-common@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [2c19d72c]
- Updated dependencies [3b32538b]
  - myst-frontmatter@1.0.1

## 1.0.0

### Major Changes

- 00c05fe9: Migrate to ESM modules

### Patch Changes

- Updated dependencies [00c05fe9]
  - myst-spec-ext@1.0.0

## 0.0.28

### Patch Changes

- e530b082: Add classes to control code latex output for listing and minted environments
- Updated dependencies [97518ca3]
- Updated dependencies [f97d4d50]
  - myst-frontmatter@0.0.14

## 0.0.27

### Patch Changes

- 330c0f08: Add check to include any recursive commands within plugins in LaTeX

## 0.0.26

### Patch Changes

- Updated dependencies [79e24fd7]
- Updated dependencies [b2ac9d13]
  - myst-common@0.0.17
  - myst-spec-ext@0.0.12

## 0.0.25

### Patch Changes

- 685bbe58: Add SI Units (see https://texdoc.org/serve/siunitx/0)
- ff43d9c9: Remove {name} template from getting printed into single article exports
- Updated dependencies [8b1f65d9]
- Updated dependencies [79743342]
- Updated dependencies [685bbe58]
- Updated dependencies [3da85094]
  - myst-frontmatter@0.0.13
  - myst-spec-ext@0.0.11

## 0.0.24

### Patch Changes

- Updated dependencies [caf45cd1]
  - myst-frontmatter@0.0.12

## 0.0.23

### Patch Changes

- Updated dependencies [039a49a3]
- Updated dependencies [d28b5e9d]
  - myst-frontmatter@0.0.11
  - myst-common@0.0.16

## 0.0.22

### Patch Changes

- 98c47422: Fix bug where empty comment errors on myst-to-tex
- d6d41e51: Copyright symbol must have trailing whitespace, see https://texfaq.org/FAQ-xspace
- c832b38e: FootnoteDefinitions remain on the mdast tree during processing
- Updated dependencies [c832b38e]
- Updated dependencies [0ab667e5]
- Updated dependencies [c832b38e]
  - myst-frontmatter@0.0.10
  - myst-spec-ext@0.0.10
  - myst-common@0.0.15

## 0.0.21

### Patch Changes

- 762baee5: Use \newline instead of \\ for breaks in latex export
- 5a81cd36: Use non-normalized label for latex figure
- 44026903: Escape basic characters in latex href

## 0.0.20

### Patch Changes

- 3abbec6e: Improve footnote whitespace and warnings in myst-to-tex
- 55d64468: Assume enumerated is default true for "star" check in myst-to-tex

## 0.0.19

### Patch Changes

- a353dba6: Support myst 'comment' node in docx/html/jats
- 0859b295: Implement footnotes in myst-to-tex
- 8747eecd: Convert myst 'comment' nodes to latex

## 0.0.18

### Patch Changes

- Updated dependencies [ccd1d5ee]
  - myst-frontmatter@0.0.9

## 0.0.17

### Patch Changes

- Updated dependencies [9105d991]
  - myst-common@0.0.14

## 0.0.16

### Patch Changes

- Updated dependencies
  - myst-common@0.0.13

## 0.0.15

### Patch Changes

- Updated dependencies [9f9954d2]
  - myst-frontmatter@0.0.8

## 0.0.14

### Patch Changes

- 93fcaf3a: Support include node in myst-to-docx and myst-to-tex

## 0.0.13

### Patch Changes

- 2f268d18: Embeded content from other pages resolves on single page PDF/docx export

## 0.0.12

### Patch Changes

- Updated dependencies [e1a2407f]
  - myst-frontmatter@0.0.7

## 0.0.11

### Patch Changes

- Updated dependencies [c27a0587]
- Updated dependencies [3769a662]
- Updated dependencies [5436ab41]
- Updated dependencies [0aff6dc1]
- Updated dependencies [5436ab41]
- Updated dependencies [8b779cf7]
- Updated dependencies [770bb8da]
  - myst-frontmatter@0.0.6

## 0.0.10

### Patch Changes

- 27388448: Update packages to unstarred versions
- 8cdb5842: Capture the `framed` environment when creating admonitions
- Updated dependencies [27388448]
  - myst-common@0.0.12

## 0.0.9

### Patch Changes

- ececeab6: Fix bug when table row has no content
- Updated dependencies [ececeab6]
  - myst-common@0.0.10

## 0.0.8

### Patch Changes

- 6439be3b: Add additional export conversions (`&nbsp;` and `\$\times# myst-to-tex) to myst-to-tex
- Updated dependencies [5403b5b5]
- Updated dependencies [11ff02b4]
  - myst-frontmatter@0.0.4
  - myst-common@0.0.8

## 0.0.7

### Patch Changes

- 184ad9f9: Move to https://github.com/jupyter-book/mystmd
- Updated dependencies [184ad9f9]
- Updated dependencies [615c1441]
- Updated dependencies [3fba7cb7]
  - myst-common@0.0.5
  - myst-frontmatter@0.0.3

## 0.0.6

### Patch Changes

- a662904: Add definition lists to latex

## 0.0.5

### Patch Changes

- 4d560d1: Export packages from myst-to-tex

## 0.0.4

### Patch Changes

- The package myst-utils was renamed to myst-common, we missed registering this by 7 hours. Super annoying, but it needs a bump across all packages.
- Updated dependencies
  - myst-common@0.0.3

## 0.0.3

### Patch Changes

- edf10cd: Handle breaks in latex
- Updated dependencies [2b85858]
  - myst-common@0.0.2

## 0.0.2

### Patch Changes

- b63638b: Handle equation environment duplicates

## 0.0.1

### Patch Changes

- f048f5a: Initial working latex converter
