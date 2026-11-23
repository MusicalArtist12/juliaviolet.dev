import Markdown from "react-markdown";
import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

import About, {metadata} from "@/public/about.md"

export default function Home() {
  console.log(metadata)
  return <main>
    <About/>
  </main>
}
