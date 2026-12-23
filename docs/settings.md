---
title: Project settings
description: Project and page settings for MyST
---

The `settings` field in the project or page frontmatter allows you to change how the parsing, transforms, plugins, or other behaviors of mystmd.

Here's an example of settings specified in **project frontmatter**

```{code-block} yaml
:filename: myst.yml
project:
  settings:
    output_matplotlib_strings: remove
    output_stderr: remove-warn
```

Here's an example of settings in **page frontmatter**

```{code-block} yaml
:filename: page.md

settings:
  output_matplotlib_strings: remove
  output_stderr: remove-warn
```

(project-settings)=

## Available settings fields

(setting:output_stderr)=
output_stderr
: Remove, warn or error on stderr outputs. (e.g. DeprecationWarnings, RuntimeWarnings)

    - `"show"`: (default): show all stderr (unless a `remove-stderr` tag is present on the cell)
    - `"remove"`: remove all stderr outputs
    - `"remove-warn"` or `"remove-error"`: remove all stderr, and log a warning or error
    - `"warn"` or "error": log a warning or error if a stderr is found

: Can be controlled or overridden by a [notebook cell tag](#tbl:notebook-cell-tags).

(setting:output_stdout)=
output_stdout
: Remove, warn or error on stdout outputs. (e.g. long text outputs, like text-based progress bars)

    - `"show"`: (default): show all stdout (unless a `remove-stdout` tag is present on the cell)
    - `"remove"`: remove all stdout outputs
    - `"remove-warn"` or `"remove-error"`: remove all stdout, and log a warning or error
    - `"warn"` or "error": log a warning or error if a stdout is found

: Can be controlled or overridden by a [notebook cell tag](#tbl:notebook-cell-tags).

(setting:output_matplotlib_strings)=
output_matplotlib_strings
: Remove, warn, or error on cell outputs that return a string-based Python object (e.g., matplotlib strings outputs, such as `<Figure size 720x576 with 1 Axes>` or `Text(0.5, 0.98, 'Test 1')`). These can also be suppressed by ending your cell content with a semicolon in Jupyter Notebooks. The default is to remove these and warn (`"remove-warn"`).

    - `"show"`: show all matplotlib strings in outputs
    - `"remove"`: remove all matplotlib strings in outputs
    - `"remove-warn"` (default) or `"remove-error"`: remove all matplotlib strings in outputs, and log a warning or error
    - `"warn"` or "error": log a warning or error if matplotlib strings in outputs

## Markdown Parsing Settings

Adding an object of `parser` to the settings will allow you to control various parser behaviors.
For example:

```{code-block} yaml
:filename: myst.yml
project:
  settings:
    parser:
      # Turn off dollar math syntax
      dollarmath: false
      # Turn on strikethrough syntax
      strikethrough: true
```

:::{warning}
Markdown parsing settings currently only work on the `myst.yml` project settings, not the page frontmatter.
:::

(setting:parser:dollarmath)=
dollarmath
: Enable or disable inline dollar math parsing (e.g., `$x^2$` syntax).

    - `true` (default): Enable inline dollar math parsing
    - `false`: Disable inline dollar math parsing

    When disabled, dollar signs (`$`) will be treated as regular text characters and not parsed as math delimiters. This can be useful if you have frequent uses of dollar signs, such as currency, in your content that are not meant to be math.

(setting:parser:strikethrough)=
strikethrough
: Enable or disable strikethrough parsing with double tildes (e.g., `~~text~~`).

    - `false` (default): Treat tildes as regular text characters
    - `true`: Parse text between double tildes as strikethrough

    This can be useful for content that people also open in Jupyter or Colab, which show `~~text~~` as strikethrough.

(setting:infer_dois_from_urls)=
infer_dois_from_urls
: Infer DOIs from non-doi.org link URLs (for example, publisher article pages, biorxiv, or zenodo).

    - `false` (default): Only `doi.org` links, raw DOI strings, and `doi:` links are recognized
    - `true`: infer DOIs from all links that end in a valid DOI (legacy behavior)

## LaTeX Rendering Settings

Adding an object of `myst_to_tex` to the settings will allow you to control various default parts of how the LaTeX renderer behaves.

(setting:myst_to_tex:code_style)=
code_style
: Change the code rendering when writing code.

    - `"verbatim"` (default): Use the `\begin{verbatim}` environment
    - `"minted"`: Use the `\begin{minted}` environment with the language of the code block used
    - `"listings"`: Use the `\begin{listings}` environment with the language of the code block used

(setting:myst_to_tex:beamer)=
beamer
: Indicate you are building a beamer presentation.

    - `true`: Add `\begin{frame}` environment for each block, delimited by `+++`, and enable presentation outline with block metadata `+++ {"outline":true}`
    - `false` (default): No extra `\begin{frame}` environment will be used

(setting:error_rules)=

## Error Rules

The `error_rules` list in the project configuration can be used to disable or modify logging rules in the CLI:

```{code-block} yaml
:filename: myst.yml
project:
  error_rules:
    - rule: math-eqnarray-replaced
      severity: ignore
    - rule: link-resolves
      severity: ignore
      keys:
        - /known-internal-link
        - https://flaky-connection.com
        - 'https://example.org/**'
        - 'https://*.example.com/**'
```

The `severity` of each rule can be set to `ignore`, `warn`, or `error`. If the rule is triggered, then the severity listed will be adopted rather than the default log message severity. For example, the above configuration updates will no longer warn on `math-eqnarray-replaced` and will also ignore the two explicit links and the two link patterns listed in the configuration when running `myst build --check-links --strict`.

**The default severity is `ignore`**. Simply listing the rule IDs as strings will ignore those rules.

**To discover the rule ID**, run myst in debug mode (i.e. `myst --debug build`) to get the error (and optional key) printed to the console.

Some error rules support a `key` field that identifies specific instances of the error. This allows you to target particular cases rather than all instances of a rule. For example, the `link-resolves` rule uses the URL as the key, allowing you to ignore specific broken links while still checking others. Similarly, the `doi-link-valid` rule uses the DOI value as the key, so you can ignore specific invalid DOIs while still validating others. When a rule supports keys, you can provide a list of keys (or key patterns) in the `keys` field to match multiple specific instances.

:::{seealso .dropdown} List of Error Rules

The full list of errors and warnings used across MyST with their defaults shown.

```{myst:error-rules-list}

```

:::

### Keys for directive options and frontmatter

Two common sources of noisy warnings also provide keys, so you can ignore specific instances without silencing the whole rule. This is handy for notebooks round-tripped through Jupyter, which carry extra metadata that MyST does not use.

- `directive-options-correct` uses `<directive>.<option>` as the key, e.g. `code-cell.cell_style` for `unexpected option "cell_style" provided (in code-cell)`.
- `valid-page-frontmatter` uses the dot-separated path of an ignored (unknown) frontmatter key, e.g. `jupytext.encoding` or `language_info`.

Use a glob such as `code-cell.*` to ignore every unexpected option of one directive. See the example below, which also shows how to combine keys with `paths`. Run myst with `--debug` to see the exact rule and key for any message.

### Restrict rules to certain files with `paths`

A rule can also be limited to the files where the issue is reported, using `paths`. Each entry is a glob pattern that MyST matches against the file path relative to the folder that contains `myst.yml`, with `/` separators. When a rule has both `keys` and `paths`, both must match. The first matching rule wins, so put more specific rules first.

```{code-block} yaml
:filename: myst.yml
project:
  error_rules:
    # Ignore broken links in the meeting notes (paths only: any link in these files)
    - rule: link-resolves
      paths:
        - 'meeting-notes/**/*'
      severity: ignore
    # Downgrade the remaining ones for these URLs to warnings (keys only: any file)
    - rule: link-resolves
      keys:
        - 'https://github.com/**'
      severity: warn
    # Ignore unexpected cell options, but only in the notebooks folder (keys AND paths)
    - rule: directive-options-correct
      keys:
        - 'code-cell.cell_style'
        - 'code-cell.scrolled'
      paths:
        - 'notebooks/**/*'
    # Ignore Jupytext metadata in the frontmatter of every page
    - rule: valid-page-frontmatter
      keys:
        - 'jupytext.*'
        - 'language_info'
```

Some messages are about a file that is not a source page, such as a config file or an image being converted. These messages use the path of that file. Messages without any file never match a rule that has `paths`. Run myst with `--debug` to see the file path attached to each message.

(pattern-matching-in-keys)=

### Pattern Matching in Keys

Keys support glob patterns, allowing you to match multiple URLs or paths with a single pattern. Patterns use the same glob syntax as many modern build tools. Matching is case-sensitive, for both `keys` and `paths`, and:

- `*` matches any characters except `/` (e.g., `https://example.com/*` matches `https://example.com/page` but not `https://example.com/path/to/page`)
- `**` matches any characters including `/` (e.g., `https://example.org/**` matches all URLs under `example.org`)
- `?` matches a single character (e.g., `page?` matches `page1`, `page2`, etc.)
- `*.example.com` matches any subdomain (e.g., `www.example.com`, `blog.example.com`)
- Brace expansion like `{www,blog}.example.com` matches either `www.example.com` or `blog.example.com`
- Use `{http,https}://` to match both HTTP and HTTPS protocols (e.g., `{http,https}://api.example.com/**` matches both protocol variants)

:::{note .dropdown} Automatically Skipped Domains

The following domains are automatically skipped by the link checker and do not need to be added to error_rules:

- `example.com`, `example.org`, `example.net` (and their `www.` variants) - Reserved for documentation per RFC 2606
- `linkedin.com`, `twitter.com`, `medium.com`, `wikipedia.org` - Block automated access from CI environments

:::

### Fail builds with broken links

To fail CI when there are broken external links, combine `--check-links` with `--strict`:

```shell
$ myst build --check-links --strict
```

Both flags are needed:

- `--check-links` checks every external link and reports broken ones in the build log, but on its own does not cause the build to fail.
- `--strict` exits non-zero on any errors reported during the build.

Together they will cause a build to fail if any links are broken.

#### Ignore specific URLs

To skip some URL patterns (e.g. if you know they are flaky), add those URLs as `keys` under the `link-resolves` rule in your `myst.yml` with `severity: ignore`.

```{code-block} yaml
:filename: myst.yml
project:
  error_rules:
    - rule: link-resolves
      severity: ignore
      keys:
        - '{http,https}://legacy-api.mysite.com/**'
        - '{http,https}://staging.mysite.com/**'
```

The `keys` values support glob patterns - see [Pattern Matching in Keys](#pattern-matching-in-keys) above.

:::{tip} Omitting `severity:` has the same effect as `severity: ignore`

Entries listed under `error_rules` default to `severity: ignore` (see [the error rules section](#setting:error_rules)). Setting it explicitly makes the intent obvious at a glance.
:::
