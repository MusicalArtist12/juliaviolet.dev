import type { Config } from "@react-router/dev/config";
import fs from "node:fs"

// we don't really need to do much at runtime for this type of project.
// so disable server-side rendering for hosting on github, and prerender everything and anything
const projectSlugs = fs.readdirSync('./data/projects/').map(x => x.replace(".md", ""))

export default {
  // Config options...
  ssr: false,
  async prerender({ getStaticPaths }) {

    return [
      ...getStaticPaths(),
      ...projectSlugs.map((s) => `/projects/${s}`),
    ];
  },
} satisfies Config;
