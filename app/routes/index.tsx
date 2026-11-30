import type { Route } from "./+types/index";
import About, {metadata} from "@/pages/about.md"

export default function Index() {
  return <main>
    <title>Juliaviolet.dev</title>
    <meta name="description" content="I'm a computer scientist, game developer, and software engineer!"/>

    <meta property="og:title" content="Juliaviolet.dev"/>
    <meta property="og:image" content="favicon_hidpi.png"/>

    <article>
      <h1>{metadata.header.title}</h1>
      <h2>{metadata.header.subtitle}</h2>
      <About/>
    </article>
  </main>
}
