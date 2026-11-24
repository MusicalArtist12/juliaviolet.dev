import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import markdownImporter from "./plugins/markdownImporter/importer.ts";

export default defineConfig({
  plugins: [
    reactRouter(),
    markdownImporter({
      reactMarkdownOptions: {
        remarkPlugins: [],
        rehypePlugins: [],
      }
    })
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
