# tex-to-myst

## 1.1.2

### Patch Changes

- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1
  - myst-spec-ext@1.13.1
  - myst-frontmatter@1.13.1

## 1.1.1

### Patch Changes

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

- 6767381: Fix LaTeX inline code and listings conversion
- 5a2b22e: Update eslint package metadata
- Updated dependencies [5a2b22e]
- Updated dependencies [fe3a7d4]
  - myst-common@1.12.0
  - myst-frontmatter@1.12.0
  - myst-spec@0.0.7
  - myst-spec-ext@1.12.0

## 1.0.48

### Patch Changes

- Updated dependencies [d258a30]
- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-frontmatter@1.10.2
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
  - myst-common@1.10.1
  - myst-spec@0.0.6
  - myst-frontmatter@1.10.1
  - myst-spec-ext@1.10.1

## 1.0.46

### Patch Changes

- 2b2177f: Fix \string macro leaking its name into image filenames in tex-to-myst.
  Remove quotes when reading filenames from includegraphics.

## 1.0.45

### Patch Changes

- Updated dependencies [045953f]
  - myst-frontmatter@1.9.4
  - myst-common@1.9.4
  - myst-spec-ext@1.9.4

## 1.0.44

### Patch Changes

- Updated dependencies [88d2136]
- Updated dependencies [d45faf3]
  - myst-common@1.9.3
  - myst-frontmatter@1.9.3
  - myst-spec-ext@1.9.3

## 1.0.43

### Patch Changes

- Updated dependencies [2e6e81f]
  - myst-spec-ext@1.9.2
  - myst-common@1.9.2
  - myst-frontmatter@1.9.2

## 1.0.42

## 1.0.41

### Patch Changes

- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
- Updated dependencies [6f6032b7]
  - myst-common@1.7.6
  - myst-frontmatter@1.7.6
  - myst-spec-ext@1.7.6

## 1.0.40

### Patch Changes

- f888081: Fix tex figures with no arguments

## 1.0.39

### Patch Changes

- 3ce5404c: Update width of image
- Updated dependencies [eb411d0b]
  - myst-spec-ext@1.7.4
  - myst-common@1.7.4
  - myst-frontmatter@1.7.4

## 1.0.38

### Patch Changes

- ce3c11c: Update inter-version deps

## 1.0.37

### Patch Changes

- e3c3efa7: Add latex support for hyperlink and hypertarget
- 5d5c2893: Add cancel to latex
- Updated dependencies [760e411]
  - myst-frontmatter@1.6.1
  - myst-common@1.6.1
  - myst-spec-ext@1.6.1

## 1.0.36

## 1.0.35

### Patch Changes

- 0625105e: Citation improvements for latex (citealp)
- Updated dependencies [85520edd]
- Updated dependencies [da224b78]
- Updated dependencies [4e880f3e]
- Updated dependencies [e2b74f4d]
  - myst-frontmatter@1.5.4
  - myst-spec-ext@1.5.4
  - myst-common@1.5.4

## 1.0.34

### Patch Changes

- Updated dependencies [857c5acf]
- Updated dependencies [313b218]
  - myst-spec-ext@1.5.3
  - myst-frontmatter@1.5.3
  - myst-common@1.5.3

## 1.0.33

## 1.0.32

### Patch Changes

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
  - myst-spec-ext@1.5.1
  - myst-common@1.5.1

## 1.0.30

### Patch Changes

- 8fb32d3a: Support wrapfigure environment
- cc68b984: Differentiate behavior of newcommand, renewcommand, providecommand
- de4c3912: Remove curly braces around properties in verbatim latex handler
- Updated dependencies [1e2092dc]
  - myst-common@1.4.7
  - myst-frontmatter@1.4.7
  - myst-spec-ext@1.4.7

## 1.0.29

### Patch Changes

- Updated dependencies [65ade89]
- Updated dependencies [435c4329]
  - myst-frontmatter@1.4.4
  - myst-common@1.4.4
  - myst-spec-ext@1.4.4

## 1.0.28

## 1.0.27

### Patch Changes

- Updated dependencies [3b008cbb]
- Updated dependencies [e0cd47e3]
- Updated dependencies [f656e572]
  - myst-spec-ext@1.3.0
  - myst-common@1.3.0
  - myst-frontmatter@1.3.0

## 1.0.26

### Patch Changes

- 54bb6522: Export latex default handlers
- Updated dependencies [2c4e3057]
- Updated dependencies [9271361]
  - myst-frontmatter@1.2.0
  - myst-common@1.2.0
  - myst-spec-ext@1.2.0

## 1.0.25

### Patch Changes

- 5b6f367e: Add more listings styles for verbatim environment.
- Updated dependencies [5aa3ea2f]
- Updated dependencies [5aa3ea2f]
- Updated dependencies [c38cc28]
  - myst-common@1.1.34
  - myst-frontmatter@1.1.34
  - myst-spec-ext@1.1.34

## 1.0.24

### Patch Changes

- d247a88: Parse latex table alignments and longtable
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

- 1880a465: Fix bug where certain affiliations without authors crash tex-to-myst
- Updated dependencies [1880a465]
- Updated dependencies [22c5fff]
- Updated dependencies [1880a465]
  - myst-common@1.1.31
  - myst-frontmatter@1.1.31
  - myst-spec-ext@1.1.31

## 1.0.22

### Patch Changes

- 8c148f7: Add Function and Procedure to algorithm handlers
- Updated dependencies [3c9d9962]
- Updated dependencies [cff47b14]
- Updated dependencies [cff47b14]
  - myst-common@1.1.28
  - myst-spec-ext@1.1.28
  - myst-frontmatter@1.1.28

## 1.0.21

### Patch Changes

- 84a89663: Support verbatim comment environment
- 0234a0ff: Add support for texttimes
- 9f359e2b: Support quote and displayquote environments as well as epigraph macro
- 822ee744: Change \\ in latex to add a break, already supported in tables.
- 5ed4fa65: Support textrm
- 6a97176d: Add quotation to handlers
- Updated dependencies [9cdd2044]
  - myst-common@1.1.26
  - myst-frontmatter@1.1.26
  - myst-spec-ext@1.1.26

## 1.0.20

### Patch Changes

- 4ac0833: Add tex-include to allow for input of sub-tex files
- 4ac0833: Recognize input / include statements
- Updated dependencies [03db3a35]
  - myst-frontmatter@1.1.25
  - myst-common@1.1.25
  - myst-spec-ext@1.1.25

## 1.0.19

### Patch Changes

- d5416ff8: Add subref, subfigure, and landscape functions for tex
- Updated dependencies [d5416ff8]
  - myst-spec-ext@1.1.24
  - myst-common@1.1.24
  - myst-frontmatter@1.1.24

## 1.0.18

### Patch Changes

- e2e6caa7: Support cref
- Updated dependencies [50416784]
- Updated dependencies [50416784]
- Updated dependencies [01322e48]
  - myst-frontmatter@1.1.23
  - myst-spec-ext@1.1.23
  - myst-common@1.1.23

## 1.0.17

### Patch Changes

- cb3bad07: Improve latex characters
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

## 1.0.16

### Patch Changes

- 6354420: Update versions of myst packages

## 1.0.15

### Patch Changes

- Updated dependencies [a58eddf2]
  - myst-frontmatter@1.1.19
  - myst-common@1.1.19
  - myst-spec-ext@1.1.19

## 1.0.14

### Patch Changes

- Updated dependencies [6693972b]
- Updated dependencies [2dfde615]
- Updated dependencies [81a47ef5]
  - myst-frontmatter@1.1.15
  - myst-spec-ext@1.1.15
  - myst-common@1.1.15

## 1.0.13

### Patch Changes

- 9410e8d: Fix circular dependencies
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

- Updated dependencies [f15ec37b]
- Updated dependencies [4534f995]
- Updated dependencies [f15ec37b]
- Updated dependencies [f15ec37b]
  - myst-frontmatter@1.1.12
  - myst-common@1.1.12
  - myst-spec-ext@1.1.12

## 1.0.11

## 1.0.10

### Patch Changes

- fb4cb203: Ensure spaces are picked up after macros
- 3980b6ff: Ensure there is no space before ~
- 417efdc9: Add `algorithm` and `algorithmic` handlers for latex parsing
  - Figures: Environment centering
  - newtheorem in frontmatter is parsed
  - safely ignore `itemsep`, `setcounter`, `cmidrule` for now

- cd674261: Support for cline, itemsep (has arguments), par, env centering bug
- e3edb2aa: Fix SI unit parsing bug
- 9010aa81: Parse tex-macros
- a7f830af: Support for sub-equations, including adding the MathGroup node.
- b14b3a4a: Leading space in paragraph bug
- Updated dependencies [417efdc9]
- Updated dependencies [ebe096b7]
- Updated dependencies [a7f830af]
- Updated dependencies [1574ff8]
  - myst-spec-ext@1.1.11
  - myst-frontmatter@1.1.11
  - myst-common@1.1.11

## 1.0.9

### Patch Changes

- Updated dependencies [5737951e]
  - myst-spec-ext@1.1.10
  - myst-common@1.1.10
  - myst-frontmatter@1.1.10

## 1.0.8

### Patch Changes

- bb2cd4fb: Add nameref and adjustwidth nodes for parsing latex
- 8fa5f438: Support `\bf` in table cells.
- 6fa758f8: Updates to various latex parsing functions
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

## 1.0.7

### Patch Changes

- Updated dependencies [e846cf4]
  - myst-common@1.1.8
  - myst-frontmatter@1.1.8
  - myst-spec-ext@1.1.8

## 1.0.6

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

- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies [44ff6917]
- Updated dependencies
  - myst-common@1.1.0
  - myst-frontmatter@1.1.0
  - myst-spec-ext@1.1.0

## 1.0.3

## 1.0.2

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-frontmatter@1.0.2
  - myst-spec-ext@1.0.2
  - myst-common@1.0.2

## 1.0.1

### Patch Changes

- 6fa7f022: Updates to chemical formulas and verbatim parsing
- 3b32538b: Add comment node functionality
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

- Updated dependencies [97518ca3]
- Updated dependencies [f97d4d50]
  - myst-frontmatter@0.0.14

## 0.0.27

### Patch Changes

- 1a8040e4: Add resizebox macro as a pass through

## 0.0.26

### Patch Changes

- Updated dependencies [79e24fd7]
- Updated dependencies [b2ac9d13]
  - myst-common@0.0.17
  - myst-spec-ext@0.0.12

## 0.0.25

### Patch Changes

- 685bbe58: Add SI Units (see https://texdoc.org/serve/siunitx/0)
- da8abded: Groups of accented characters are picked up correctly
- da8abded: Allow characters in groups {\c S} --> Ş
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

- e5fb426a: Allow LaTeX macros in options when parsing arguments
- 265a8ed4: Ensure suffix/prefix is on the cite node not citeGroup
- Updated dependencies [c832b38e]
- Updated dependencies [0ab667e5]
- Updated dependencies [c832b38e]
  - myst-frontmatter@0.0.10
  - myst-spec-ext@0.0.10
  - myst-common@0.0.15

## 0.0.21

### Patch Changes

- Updated dependencies [45ecdf86]
  - myst-spec-ext@0.0.9

## 0.0.20

### Patch Changes

- cf7b7004: Fix multirow/multicolumn tex macros to correctly close nodes
- 6713f432: All citations are groups for correct parenthetical rendering
- 6713f432: Tex \cite explicitly makes narrative citations
- 70519a00: Support supertabular tex environment
- 826276dc: Basic support for multiple minipage figures in a single tex figure
- b4670ec4: Support tex adjustbox argument
- 82b583ba: Fix bug with undefined myst node associated with table macros
- Updated dependencies [833be5a9]
  - myst-spec-ext@0.0.8

## 0.0.19

### Patch Changes

- 4da8eef5: Warn on multiple titles in latex
- 452846eb: Support multirow macro
- 4da8eef5: Support latex renewcommand
- 4da8eef5: Pass on latex commands adjustbox, makecell, textwidth, onecolumn
- 9fcf25a9: Add citation nodes to myst-spec-ext
- 452846eb: Implement multicolumn macro
- Updated dependencies [9fcf25a9]
  - myst-spec-ext@0.0.7

## 0.0.18

### Patch Changes

- 7a78b7be: Only insert figure number for latex \ref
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

## 0.0.13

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

- Updated dependencies [27388448]
  - myst-common@0.0.12

## 0.0.2

### Patch Changes

- 8b545a0b: Argument parsing improvements for nested parenthesis
- a79a78c4: Capture abstract information for blocks
- Updated dependencies [bfd72456]
- Updated dependencies [e7330dbb]
- Updated dependencies [0a87866d]
- Updated dependencies [6ebaffda]
  - myst-frontmatter@0.0.5
  - myst-common@0.0.11

## 0.0.1

- Initial Release
