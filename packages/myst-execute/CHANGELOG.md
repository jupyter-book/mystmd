# myst-execute

## 0.6.1

### Patch Changes

- Updated dependencies [b576368]
  - myst-spec@0.0.8
  - myst-common@1.13.1
  - myst-frontmatter@1.13.1

## 0.6.0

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
  - myst-cli-utils@2.0.17
  - myst-common@1.12.0
  - myst-frontmatter@1.12.0
  - myst-spec@0.0.7

## 0.5.0

### Minor Changes

- 7fda16f: Switch to ipynb build cache

### Patch Changes

- 71aec67: Fix type export
- e8045bc: Set type to console for execution options
- d41a821: Fix path handling on Windows
- 95aa76d: Update package metadata
- 12f4721: Fix dependencies / types
- bde9e9c: Bump @jupyterlite/services and fix types
- Updated dependencies [7fda16f]
- Updated dependencies [aba633a]
- Updated dependencies [d09d3e5]
- Updated dependencies [029025f]
- Updated dependencies [a540867]
- Updated dependencies [68ee310]
- Updated dependencies [6bc2b49]
- Updated dependencies [95aa76d]
  - myst-common@1.10.1
  - myst-spec@0.0.6
  - myst-frontmatter@1.10.1
  - myst-cli-utils@2.0.15

## 0.4.0

### Minor Changes

- c738873: Add static_files option to project frontmatter for copying files into build output with stable URLs

### Patch Changes

- fa23fa7: Only copy thebe JS when necessary
- 5fcb458: Choose a random port on execution
  - myst-common@1.10.0

## 0.3.5

### Patch Changes

- 72172ff: Await connection end for jupyter kernel

## 0.3.4

### Patch Changes

- 0ddb337: Fix handling of update_display_data

## 0.3.3

### Patch Changes

- 519ef0e: Kill process trees on linux when shutting down the application and jupyter servers
- Updated dependencies [88d2136]
- Updated dependencies [519ef0e]
  - myst-common@1.9.3
  - myst-cli-utils@2.0.13

## 0.3.2

### Patch Changes

- 2e6e81f: Add support for new Outputs node
  - myst-common@1.9.2

## 0.3.1

### Patch Changes

- a702766: Fix execution bug: no need for kernelspec if no executable content

## 0.3.0

### Minor Changes

- 30acc57: Add cache control for execution

### Patch Changes

- Updated dependencies [30acc57]
  - myst-common@1.9.0

## 0.2.0

### Minor Changes

- 38579e6: Bump @jupyterlab/services pin

### Patch Changes

- Updated dependencies [a85b321]
- Updated dependencies [df8bbb0]
- Updated dependencies [c736b16]
  - myst-cli-utils@2.0.12
  - myst-common@1.8.3

## 0.1.2

### Patch Changes

- 67bc9b8d: Use NotebookCellTags for raises-exception and skip-execution
- Updated dependencies [67bc9b8d]
- Updated dependencies [0d82810f]
  - myst-common@1.7.6

## 0.1.1

### Patch Changes

- ce3c11c: Update inter-version deps

## 0.1.0

### Minor Changes

- a2519bb3: Add skip-execution tag support

### Patch Changes

- myst-common@1.6.1

## 0.0.9

### Patch Changes

- 41d8f35e: Fix overzealous missing kernelspec warning

## 0.0.8

### Patch Changes

- b3e9df9d: Update to Project Jupyter and change all URLs
- Updated dependencies [b3e9df9d]
  - myst-cli-utils@2.0.10
  - myst-common@1.5.1

## 0.0.7

### Patch Changes

- 28642fe: Add error messages for failed kernel execution
- Updated dependencies [0576d5ad]
  - myst-common@1.5.0

## 0.0.6

### Patch Changes

- 3b008cbb: Move from using `data.type = notebook-code` to `block.kind = notebook-code`
- 69457615: Update dependencies
- Updated dependencies [e0cd47e3]
  - myst-common@1.3.0

## 0.0.5

### Patch Changes

- dbcef422: Define kernel path relative to server base-path
- Updated dependencies [2c4e3057]
- Updated dependencies [9271361]
  - myst-common@1.2.0

## 0.0.4

### Patch Changes

- 49fd6b98: Better error messages when connection to Jupyter fails
- Updated dependencies [5aa3ea2f]
- Updated dependencies [5aa3ea2f]
  - myst-common@1.1.34

## 0.0.3

### Patch Changes

- 36decbb4: Move fetch function to session
- Updated dependencies [36decbb4]
  - myst-cli-utils@2.0.8
  - myst-common@1.1.27

## 0.0.2

### Patch Changes

- d2a2a41: Integrate myst-execute into the CLI
  - myst-common@1.1.24

## 0.0.1

### Patch Changes

- 01322e48: Add myst-execute package
- Updated dependencies [01322e48]
  - myst-common@1.1.23
