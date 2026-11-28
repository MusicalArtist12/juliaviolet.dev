declare module '*.md' {
  import type { ComponentType } from 'react';
  const MarkdownComponent: ComponentType;

  export const metadata: Record<string, string | any>;
  export const content: string;
  export const path: string;
  export default MarkdownComponent;
}

type MarkdownFile = {
  metadata: Record<string, string | any>;
  content: string;
  path: string;
  default: MarkdownComponent;
}