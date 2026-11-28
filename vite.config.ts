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
        components: {
          h1: "h3",
          h2: "h4",
          h3: "h5"
        }
      }
    })
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
