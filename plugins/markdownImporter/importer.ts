// js-yaml, react-markdown

import path from 'node:path';
import fs from 'node:fs'
import {load} from "js-yaml"

import { type Options } from 'react-markdown';

const regex = /\.md$/



// basically this creates a module for every single markdown file
export default function markdownImporter({reactMarkdownOptions} : {reactMarkdownOptions?: Options} = {}) {
  return {
    name: 'markdown-importer',
    resolveId: {
      filter: { id: regex },
      handler(source: string, importer: string) {
        return path.resolve(path.dirname(importer), source);
      },
    },
    load: {
      filter: { id: regex },
      handler(id: string) {
        const raw = fs.readFileSync(id, 'utf8')
        const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

        if (!match) {
          return ""
        }

        const content = JSON.stringify(match[2])
        const metadata = JSON.stringify(load(match[1]))

        // code that writes code. freaking brilliant
        return {
          code: `
            import { createElement } from "react";
            import Markdown from "react-markdown";

            import config from "/markdown.config.ts"

            export const metadata = ${metadata}
            export const content = ${content}
            export const path = "${id}"

            // the second argument here is props

            console.log('Loaded markdown config:', config);

            export default () => createElement(Markdown, config, ${content});
          `,
          map: {
            mappings: ''
          }
        }
      },
    },
  };
}
