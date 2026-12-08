# myst-roles

## 1.8.2

### Patch Changes

- myst-common@1.13.1
  - myst-spec-ext@1.13.1

## 1.8.1

### Patch Changes

- myst-common@1.13.0
  - myst-spec-ext@1.13.0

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
  - myst-spec-ext@1.12.0

## 1.7.5

### Patch Changes

- Updated dependencies [5c0347d]
- Updated dependencies [138805c]
  - myst-common@1.10.2
  - myst-spec-ext@1.10.2

## 1.7.4

### Patch Changes

- 95aa76d: Update package metadata
- 403caed: Add proof:_ as alias for prf:_
- Updated dependencies [7fda16f]
- Updated dependencies [95aa76d]
  - myst-common@1.10.1
  - myst-spec-ext@1.10.1

## 1.7.3

### Patch Changes

- myst-common@1.10.0
- myst-spec-ext@1.10.0

## 1.7.2

## 1.7.1

## 1.7.0

### Patch Changes

- Updated dependencies [7b989d4]
  - myst-spec-ext@1.9.5
  - myst-common@1.9.5

## 1.6.5

## 1.6.4

### Patch Changes

- 045953f: Add support for parsing decimal numbers in si role
  - myst-common@1.9.4
  - myst-spec-ext@1.9.4

## 1.6.3

### Patch Changes

- Updated dependencies [2e6e81f]
  - myst-spec-ext@1.9.2
  - myst-common@1.9.2

## 1.6.2

### Patch Changes

- Updated dependencies [a742dda]
- Updated dependencies [c2d895a]
  - myst-common@1.9.1
  - myst-spec-ext@1.9.1

## 1.6.1

### Patch Changes

- 6fe5960: Set the label for terms if not modified
- Updated dependencies [1735db4]
- Updated dependencies [30acc57]
  - myst-spec-ext@1.9.0
  - myst-common@1.9.0

## 1.6.0

### Patch Changes

- e293e72: Add node information to doc-role warning
  - myst-common@1.8.4
  - myst-spec-ext@1.8.4

## 1.5.17

### Patch Changes

- Updated dependencies [df8bbb0]
- Updated dependencies [c736b16]
  - myst-common@1.8.3
  - myst-spec-ext@1.8.3

## 1.5.16

### Patch Changes

- Updated dependencies [9cb280a4b]
  - myst-spec-ext@1.8.2
  - myst-common@1.8.2

## 1.5.15

### Patch Changes

- 0b284816: Add typst as an option to the math nodes.
- Updated dependencies [0b284816]
  - myst-spec-ext@1.8.1
  - myst-common@1.8.1

## 1.5.14

## 1.5.13

### Patch Changes

- c6213ed: Introduce a span role
  - myst-common@1.7.11
  - myst-spec-ext@1.7.11

## 1.5.12

### Patch Changes

- Updated dependencies [75bbb180]
  - myst-spec-ext@1.7.9
  - myst-common@1.7.9

## 1.5.11

### Patch Changes

- Updated dependencies [fad8f673]
  - myst-spec-ext@1.7.8
  - myst-common@1.7.8

## 1.5.10

### Patch Changes

- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
  - myst-common@1.7.6
  - myst-spec-ext@1.7.6

## 1.5.9

## 1.5.8

### Patch Changes

- Updated dependencies [eb411d0b]
  - myst-spec-ext@1.7.4
  - myst-common@1.7.4

## 1.5.7

### Patch Changes

- ce3c11c: Update inter-version deps

## 1.5.6

## 1.5.5

### Patch Changes

- 63f9265b: Improve the parsing of `cite:alp`
- Updated dependencies [85db77c7]
- Updated dependencies [8ba7b73a]
  - myst-spec-ext@1.6.0
  - myst-common@1.6.0

## 1.5.4

### Patch Changes

- Updated dependencies [4e880f3e]
  - myst-spec-ext@1.5.4
  - myst-common@1.5.4

## 1.5.3

### Patch Changes

- 857c5acf: Add raw directives/roles for inserting tex/typst-specific content
- Updated dependencies [857c5acf]
  - myst-spec-ext@1.5.3
  - myst-common@1.5.3

## 1.5.2

### Patch Changes

- 134598fd: Add index directives/roles to myst-cli
- Updated dependencies [134598fd]
- Updated dependencies [3fd53be8]
  - myst-common@1.5.2
  - myst-spec-ext@1.5.2

## 1.5.1

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-spec-ext@1.5.1
  - myst-common@1.5.1

## 1.5.0

### Patch Changes

- Updated dependencies [0576d5ad]
  - myst-common@1.5.0
  - myst-spec-ext@1.5.0

## 1.4.4

### Patch Changes

- myst-common@1.4.5
- myst-spec-ext@1.4.5

## 1.4.3

### Patch Changes

- Updated dependencies [9e311c38]
  - myst-common@1.4.2
  - myst-spec-ext@1.4.2

## 1.4.2

## 1.4.1

## 1.4.0

### Patch Changes

- Updated dependencies [3b008cbb]
- Updated dependencies [e0cd47e3]
- Updated dependencies [f656e572]
  - myst-spec-ext@1.3.0
  - myst-common@1.3.0

## 1.3.0

### Patch Changes

- Updated dependencies [2c4e3057]
- Updated dependencies [9271361]
  - myst-common@1.2.0
  - myst-spec-ext@1.2.0

## 1.2.3

### Patch Changes

- myst-common@1.1.35
- myst-spec-ext@1.1.35

## 1.2.2

### Patch Changes

- Updated dependencies [5aa3ea2f]
- Updated dependencies [5aa3ea2f]
  - myst-common@1.1.34
  - myst-spec-ext@1.1.34

## 1.2.1

### Patch Changes

- Updated dependencies [bba5baf9]
- Updated dependencies [117d6008]
- Updated dependencies [ebe65816]
- Updated dependencies [20108545]
- Updated dependencies [20108545]
- Updated dependencies [117d6008]
  - myst-common@1.1.32
  - myst-spec-ext@1.1.32

## 1.2.0

### Minor Changes

- e07d55a0: Add `kbd`/`keyboard` role

### Patch Changes

- Updated dependencies [1880a465]
- Updated dependencies [22c5fff]
  - myst-common@1.1.31
  - myst-spec-ext@1.1.31

## 1.1.0

### Patch Changes

- Updated dependencies [42af3800]
  - myst-spec-ext@1.1.30
  - myst-common@1.1.30

## 1.0.24

### Patch Changes

- Updated dependencies [cbad68cc]
  - myst-spec-ext@1.1.29
  - myst-common@1.1.29

## 1.0.23

### Patch Changes

- Updated dependencies [3c9d9962]
- Updated dependencies [cff47b14]
- Updated dependencies [cff47b14]
  - myst-common@1.1.28
  - myst-spec-ext@1.1.28

## 1.0.22

### Patch Changes

- Updated dependencies [f78db0bf]
  - myst-spec-ext@1.1.22
  - myst-common@1.1.22

## 1.0.21

### Patch Changes

- myst-common@1.1.21
- myst-spec-ext@1.1.21

## 1.0.20

### Patch Changes

- 6354420: Update versions of myst packages

## 1.0.19

### Patch Changes

- 4ac26b5e: Prevent undefined children in myst-roles

## 1.0.18

### Patch Changes

- myst-common@1.1.18
- myst-spec-ext@1.1.18

## 1.0.17

### Patch Changes

- Updated dependencies [ecc6b812]
- Updated dependencies [2403f376]
  - myst-common@1.1.17
  - myst-spec-ext@1.1.17

## 1.0.16

### Patch Changes

- Updated dependencies [81a47ef5]
  - myst-spec-ext@1.1.15
  - myst-common@1.1.15

## 1.0.15

### Patch Changes

- Updated dependencies [adb9121]
- Updated dependencies [d9953976]
  - myst-common@1.1.14
  - myst-spec-ext@1.1.14

## 1.0.14

### Patch Changes

- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
- Updated dependencies [b127d5e7]
  - myst-common@1.1.13
  - myst-spec-ext@1.1.13

## 1.0.13

### Patch Changes

- 4534f995: Improve error messages for directive/role options
- Updated dependencies [4534f995]
  - myst-common@1.1.12
  - myst-spec-ext@1.1.12

## 1.0.12

### Patch Changes

- f71817fe: Improve citation parsing for prefix and suffix

## 1.0.11

## 1.0.10

### Patch Changes

- Updated dependencies [6d0e4e3f]
- Updated dependencies [6d0e4e3f]
- Updated dependencies [8b7b5fe6]
  - myst-common@1.1.9
  - myst-spec-ext@1.1.9

## 1.0.9

## 1.0.8

### Patch Changes

- d35e02bc: Change from alias as string to alias as a string-list.
- b74fb3c1: Add ruleIds to all errors/warnings across myst-cli
- 20b9a41a: Support additional citation roles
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

## 1.0.7

### Patch Changes

- 7752cb70: Bump dependency versions
- Updated dependencies [7752cb70]
  - myst-common@1.1.5
  - myst-spec-ext@1.1.5

## 1.0.6

### Patch Changes

- Updated dependencies [24c0aae7]
  - myst-common@1.1.2
  - myst-spec-ext@1.1.2

## 1.0.5

### Patch Changes

- Updates to internal dependencies
- Updated dependencies [44ff6917]
- Updated dependencies
  - myst-common@1.1.0
  - myst-spec-ext@1.1.0

## 1.0.4

### Patch Changes

- Updated dependencies [7b72b097]
- Updated dependencies [7b72b097]
- Updated dependencies [f44ee18d]
  - myst-spec-ext@1.0.3
  - myst-common@1.0.4

## 1.0.3

### Patch Changes

- b0a2a34b: Move repositories from mystjs --> mystmd
- Updated dependencies [b0a2a34b]
  - myst-spec-ext@1.0.2
  - myst-common@1.0.2

## 1.0.2

### Patch Changes

- 438cdb28: Add download role

## 1.0.1

## 1.0.0

### Major Changes

- 00c05fe9: Migrate to ESM modules

### Patch Changes

- Updated dependencies [00c05fe9]
  - myst-spec-ext@1.0.0

## 0.0.32

### Patch Changes

- de66ba19: Add glossary and term directives

## 0.0.31

## 0.0.30

### Patch Changes

- 837785a3: Add the {doc} role to look to other documents

## 0.0.29

### Patch Changes

- 78b7232e: Add support for sphinx proofs
- Updated dependencies [79e24fd7]
- Updated dependencies [b2ac9d13]
  - myst-common@0.0.17
  - myst-spec-ext@0.0.12

## 0.0.28

## 0.0.27

### Patch Changes

- 79743342: Add inline evaluation role that pulls from user_expressions
- 685bbe58: Add SI Units (see https://texdoc.org/serve/siunitx/0)
- Updated dependencies [79743342]
- Updated dependencies [685bbe58]
- Updated dependencies [3da85094]
  - myst-spec-ext@0.0.11

## 0.0.26

## 0.0.25

### Patch Changes

- Updated dependencies [d28b5e9d]
  - myst-common@0.0.16

## 0.0.24

### Patch Changes

- Updated dependencies [0ab667e5]
- Updated dependencies [c832b38e]
  - myst-spec-ext@0.0.10
  - myst-common@0.0.15

## 0.0.23

### Patch Changes

- Updated dependencies [45ecdf86]
  - myst-spec-ext@0.0.9

## 0.0.22

### Patch Changes

- Updated dependencies [833be5a9]
  - myst-spec-ext@0.0.8

## 0.0.21

### Patch Changes

- 9fcf25a9: Add citation nodes to myst-spec-ext
- Updated dependencies [9fcf25a9]
  - myst-spec-ext@0.0.7

## 0.0.20

## 0.0.19

### Patch Changes

- Updated dependencies [9105d991]
  - myst-common@0.0.14

## 0.0.18

## 0.0.17

### Patch Changes

- Updated dependencies
  - myst-common@0.0.13

## 0.0.16

### Patch Changes

- a22fafa0: Refactor role/directive implementations to allow declarative definitions. Pull all default roles/directives from mystjs and myst-cli into separate package with new implementation.
