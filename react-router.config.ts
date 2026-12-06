import type { Config } from "@react-router/dev/config";
import fs from "node:fs"

const projectSlugs = fs.readdirSync('./data/projects/').map(x => x.replace(".md", ""))

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(),
      ...projectSlugs.map((s) => `/projects/${s}`),
    ];
  },
} satisfies Config;
