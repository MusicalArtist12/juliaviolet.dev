import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import markdownImporter from "./plugins/markdownImporter/importer.ts";

import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [
    reactRouter(),
    markdownImporter(),
    svgr()
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
