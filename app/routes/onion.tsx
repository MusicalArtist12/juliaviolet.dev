import type { Route } from "./+types/onion";


import About, {metadata} from "@/pages/onion.md"

export default function Page() {

  return <main>
    <h1>{metadata.header.title}</h1>
    <h2>{metadata.header.subtitle}</h2>
    <About/>
  </main>
}
