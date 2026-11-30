import type { Route } from "./+types/onion";
import Content, {metadata} from "@/pages/onion.md"

export default function Onion() {

  const images = metadata.galleryImages.map((x: any) => {
    return <figure key={x}><img src={x}/></figure>
  })

  return <main>
    <title>Onion | Juliaviolet.dev</title>
    <meta property="og:title" content="Onion | Juliaviolet.dev"/>
    <meta name="description" content="My boy onion!"/>
    <h1>{metadata.header.title}</h1>
    <h2>{metadata.header.subtitle}</h2>
    <Content/>

    <div className="gallery">
      {images}
    </div>
  </main>
}
