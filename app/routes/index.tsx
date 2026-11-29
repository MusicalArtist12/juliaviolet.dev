import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Juliaviolet.dev" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

import About, {metadata} from "@/pages/about.md"

export default function Page() {

  return <main>
    <h1>{metadata.header.title}</h1>
    <h2>{metadata.header.subtitle}</h2>
    <About/>
  </main>
}
