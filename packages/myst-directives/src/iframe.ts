import type { Iframe, Image } from 'myst-spec-ext';
import type { DirectiveSpec, DirectiveData, GenericNode } from 'myst-common';
import { addCommonDirectiveOptions, commonDirectiveOptions } from './utils.js';

export const iframeDirective: DirectiveSpec = {
  name: 'iframe',
  arg: {
    type: String,
    doc: 'The URL source (`src`) of the HTML iframe element.',
    required: true,
  },
  options: {
    ...commonDirectiveOptions('iframe'),
    width: {
      type: String,
      doc: 'The iframe width, in CSS units, for example `50%` or `300px`.',
    },
    height: {
      type: String,
      doc: 'The iframe height, in fixed CSS units, for example `600px` or `80vh`.',
    },
    align: {
      type: String,
      doc: 'The alignment of the iframe in the page. Choose one of `left`, `center` or `right`',
    },
    title: {
      type: String,
      doc: 'The title attribute for the iframe element, describing its content for accessibility.',
    },
    placeholder: {
      type: String,
      doc: 'A placeholder image for the iframe in static exports.',
    },
  },
  body: { type: 'myst', doc: 'If provided, this will be the iframe caption.' },
  run(data: DirectiveData): GenericNode[] {
    const iframe: Iframe = {
      type: 'iframe',
      src: data.arg as string,
      width: data.options?.width as string,
      height: data.options?.height as string,
      align: data.options?.align as Iframe['align'],
      title: data.options?.title as string,
    };
    if (data.options?.placeholder) {
      iframe.children = [
        {
          type: 'image',
          placeholder: true,
          url: data.options.placeholder as string,
          alt: data.options?.alt as string,
          width: data.options?.width as string,
          height: data.options?.height as string,
          align: data.options?.align as Image['align'],
        } as Image,
      ];
    }
    if (!data.body) {
      addCommonDirectiveOptions(data, iframe);
      return [iframe];
    }
    const container = {
      type: 'container',
      kind: 'figure',
      children: [iframe, { type: 'caption', children: data.body as GenericNode[] }],
    };
    addCommonDirectiveOptions(data, container);
    return [container];
  },
};
