import type { Route } from "./+types/index";
import About, {metadata} from "@/pages/about.md"
import  "~/styles/index.css"

export default function Index() {
  const images = metadata.header.photos.map((x: any) => {
    return <figure key={x}><img src={x}/></figure>
  })

  return <main className={"index"}>
    <title>Juliaviolet.dev</title>
    <meta name="description" content="I'm a computer scientist, game developer, and software engineer!"/>

    <meta property="og:title" content="Juliaviolet.dev"/>
    <meta property="og:image" content="favicon_hidpi.png"/>

    <article>
      <h1>{metadata.header.title}</h1>
      <h2>{metadata.header.subtitle}</h2>
      <About/>
    </article>

    <div className="gallery">
      {images}
    </div>
  </main>
}
