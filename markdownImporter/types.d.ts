// src/markdown.d.ts (or vite-env.d.ts)
declare module '*.md' {
  import type { ComponentType } from 'react';
  const MarkdownComponent: ComponentType;

  export const metadata: Object;
  export const content: string;
  export const path: string;
  export default MarkdownComponent;
}