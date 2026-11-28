import Markdown from "react-markdown";
import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

import About, {metadata} from "@/pages/about.md"

export default function Page() {
  console.log(metadata)

  return <main>
    <nav>
      <a href="/projects">projects</a>
      <a href="/contact">contact</a>
    </nav>
    <h1>{metadata.header.title}</h1>
    <h2>{metadata.header.subtitle}</h2>
    <About/>
  </main>
}
