import type {
  Block as SpecBlock,
  Parent,
  StaticPhrasingContent,
  FlowContent,
  ListContent,
  PhrasingContent,
  TableCell as SpecTableCell,
  FootnoteReference as FNR,
  FootnoteDefinition as FND,
  Heading as SpecHeading,
  Image as SpecImage,
  Admonition as SpecAdmonition,
  Code as SpecCode,
  ListItem as SpecListItem,
  Container as SpecContainer,
  InlineMath as SpecInlineMath,
  Math as SpecMath,
  Node,
  CrossReference as SpecCrossReference,
  Link as SpecLink,
} from './schema.d.ts';
import type { IOutput, IMimeBundle } from '@jupyterlab/nbformat';

type Visibility = 'show' | 'hide' | 'remove';

export type IndexEntry = {
  entry: string;
  subEntry?: {
    value: string;
    kind: 'entry' | 'see' | 'seealso';
  };
  emphasis?: boolean;
};

type Target = {
  label?: string;
  identifier?: string;
  html_id?: string;
  indexEntries?: IndexEntry[];
};

export type Delete = Parent & { type: 'delete' };
export type Underline = Parent & { type: 'underline' };
export type Smallcaps = Parent & { type: 'smallcaps' };
export type DefinitionTerm = Parent & { type: 'definitionTerm' };
export type DefinitionDescription = Parent & { type: 'definitionDescription' };
export type DefinitionList = Parent & {
  type: 'definitionList';
  children: (DefinitionTerm | DefinitionDescription)[];
};
export type CaptionNumber = Parent & {
  type: 'captionNumber';
  kind: string;
  label: string;
  identifier: string;
  html_id: string;
  enumerator: string;
};

/**
 * AlgorithmLine is, e.g., a line in an algorithm and can be numbered as well as indented.
 * Otherwise this works the same as a paragraph, ideally with tighter styling.
 * The Line is used in Algorithms (e.g. when parsing from LaTeX)
 */
export type AlgorithmLine = Parent & {
  type: 'algorithmLine';
  indent?: number;
  enumerator?: string;
};

export type InlineMath = SpecInlineMath &
  Target & {
    /** Typst-specific math content. If not provided, LaTeX content will be converted to Typst. */
    typst?: string;
  };

export type Math = SpecMath & {
  kind?: 'subequation';
  tight?: 'before' | 'after' | boolean;
  /** Typst-specific math content. If not provided, LaTeX content will be converted to Typst. */
  typst?: string;
};

export type MathGroup = Target & {
  type: 'mathGroup';
  enumerated?: boolean;
  enumerator?: string;
  children: Math[];
};

export type FootnoteDefinition = FND & {
  enumerator?: string;
};

export type FootnoteReference = FNR & {
  /** @deprecated this should be enumerator */
  number?: number;
  enumerator?: string;
};

export type TableCell = SpecTableCell & { colspan?: number; rowspan?: number; width?: number };

export type TabSet = Parent & {
  type: 'tabSet';
};

export type TabItem = Parent & {
  type: 'tabItem';
  title: string;
  sync?: string;
  selected?: boolean;
};

export type Heading = SpecHeading &
  Target & {
    implicit?: true;
  };

export type Image = SpecImage & {
  urlSource?: string;
  urlOptimized?: string;
  height?: string;
  placeholder?: boolean;
};

export type Iframe = Target & {
  type: 'iframe';
  src: string;
  width?: string;
  height?: string;
  align?: Image['align'];
  class?: Image['class'];
  title?: string;
  children?: Image[];
};

export type Admonition = SpecAdmonition & {
  icon?: boolean;
  open?: boolean;
};

export type Block = SpecBlock & { kind?: string; visibility?: Visibility };
export type Code = SpecCode & {
  executable?: boolean;
  filename?: string;
  visibility?: Visibility;
};

export type ListItem = SpecListItem & {
  checked?: boolean;
};

export type CiteKind = 'narrative' | 'parenthetical';

export type Cite = {
  type: 'cite';
  kind: CiteKind;
  label: string;
  identifier?: string;
  children?: StaticPhrasingContent[];
  error?: boolean | 'not found' | 'rendering error';
  prefix?: string;
  suffix?: string;
  partial?: 'author' | 'year';
  enumerator?: string;
};

export type CiteGroup = {
  type: 'citeGroup';
  kind: CiteKind;
  children: Cite[];
  /** Text before the first cite, from the citation style */
  open?: string;
  /** Text after the last cite, from the citation style */
  close?: string;
  /** Text between cites, from the citation style */
  delimiter?: string;
};

export type SiUnit = {
  type: 'si';
  number?: string;
  unit?: string;
  units?: string[];
  alt?: string;
  value: string;
};

export interface IExpressionDisplay {
  status: 'ok';
  data: IMimeBundle;
  metadata: Record<string, any>;
}

export interface IExpressionError {
  status: 'error';
  /**
   * Exception name
   */
  ename: string;
  /**
   * Exception value
   */
  evalue: string;
  /**
   * Traceback
   */
  traceback: string[];
}

export type IExpressionResult = IExpressionError | IExpressionDisplay;

export type InlineExpression = {
  type: 'inlineExpression';
  value: string;
  identifier?: string;
  result?: Record<string, any>;
  children?: StaticPhrasingContent[];
};

export enum SourceFileKind {
  Article = 'Article',
  Notebook = 'Notebook',
  Part = 'Part',
}

export type Dependency = {
  url?: string;
  slug?: string;
  kind?: SourceFileKind;
  title?: string;
  short_title?: string;
  label?: string;
  location?: string;
  remoteBaseUrl?: string;
};

export type Embed = {
  type: 'embed';
  'remove-input'?: boolean;
  'remove-output'?: boolean;
  source?: Dependency;
  children?: (FlowContent | ListContent | PhrasingContent)[];
};

type IncludeFilter = {
  startAfter?: string;
  startAt?: string;
  endBefore?: string;
  endAt?: string;
  /** Lines start at 1 and can be negative (-1 is the last line). For example, [1, 3, [10]] will select lines 1, 3 and 10 until the end. */
  lines?: (number | [number, number?])[];
};

export type Include = {
  type: 'include';
  file: string;
  literal?: boolean;
  filter?: IncludeFilter;
  lang?: string;
  showLineNumbers?: boolean;
  /** The `match` will be removed in a transform */
  startingLineNumber?: number | 'match';
  emphasizeLines?: number[];
  filename?: string;
  identifier?: string;
  label?: string;
  children?: (FlowContent | ListContent | PhrasingContent)[];
  /** `caption` is temporary, and is used before a transform */
  caption?: (FlowContent | ListContent | PhrasingContent)[];
};

export type Raw = {
  type: 'raw';
  lang?: string;
  tex?: string;
  typst?: string;
  value?: string;
  children?: (FlowContent | ListContent | PhrasingContent)[];
};

export type Container = Omit<SpecContainer, 'kind'> & {
  kind: 'figure' | 'table' | 'quote' | 'code' | string;
  source?: Dependency;
  subcontainer?: boolean;
  noSubcontainers?: boolean;
  parentEnumerator?: string;
};

export type Output = Node &
  Target & {
    type: 'output';
    children: (FlowContent | ListContent | PhrasingContent)[];
    jupyter_data: any; // TODO: set this to IOutput
  };

export type Outputs = Node &
  Target & {
    type: 'outputs';
    children: (Output | FlowContent | ListContent | PhrasingContent)[]; // Support placeholders in addition to outputs
    visibility?: Visibility;
    scroll?: boolean;
    id?: string;
  };

export type Aside = Node &
  Target & {
    type: 'aside';
    kind?: 'sidebar' | 'margin' | 'topic';
    children?: (FlowContent | ListContent | PhrasingContent)[];
    class?: Image['class'];
  };

export type CrossReference = SpecCrossReference & {
  urlSource?: string;
  remote?: boolean;
  url?: string;
  dataUrl?: string;
  remoteBaseUrl?: string;
  html_id?: string;
  class?: Image['class'];
};

export type Link = SpecLink & {
  urlSource?: string;
  dataUrl?: string;
  internal?: boolean;
  static?: true;
  protocol?: string;
  error?: true;
  class?: Image['class'];
};

export type AnyWidget = {
  /** The type of the directive */
  type: 'anywidget';
  /** The ES module to import */
  esm: string;
  /** A unique ID of this widget */
  id: string;
  /** The model data to initialize the widget */
  model: Record<string, unknown>;
  /** URL to a css stylesheet to load for the widget */
  css?: string;
  /** Tailwind classes to apply to the container element */
  class?: string;
};

/**
 * Type narrowed Block to contain code-cells
 */

export type CodeBlock = Block & {
  kind: 'notebook-code';
  data?: {
    tags?: string[];
  };
  children: Code[];
};
