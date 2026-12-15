import type { Route } from "./+types/project";
import { data } from "react-router";
import "~/styles/project.css"
const projects: Record<string, MarkdownFile> = import.meta.glob('/data/projects/*.md', { eager: true });

// loader is misleading, we're using this to validate the path
// this is server-side. obviously.
export async function loader({ params }: Route.LoaderArgs) {
  const key = `/data/projects/${params.projectName}.md`;

  if (!projects[key]) {
    throw data("Item Not Found", { status: 404 });
  }

  return { key };
}

export default function ProjectSpecific({ loaderData }: Route.ComponentProps) {
    const module = projects[loaderData.key];
    const Project = module.default;
    const { metadata } = module;

    // TODO do https://ogp.me/#types published_time and modified_time

    const pubDate: Date = new Date(metadata.header.publishDate)
    const lastEditedDate: Date = new Date(metadata.header.lastEdited)

    let gallery = undefined

    if (metadata.galleryImages) {
      gallery = metadata.galleryImages.map((x: any) => {
        return <figure id={x}><img src={x}/></figure>
      })
    }


    return <main>
      <title>{`${metadata.header.title} | Juliaviolet.dev`}</title>

      <meta name="description" content={`${metadata.header.subtitle}`}/>

      <meta property="og:title" content={`${metadata.header.title} | Juliaviolet.dev`}/>
      <meta property="og:type" content="article"/>
      <meta property="article:author" content="Julia Abdel-Monem"/>
      <meta property="article:published_time" content={pubDate.toISOString()}/>
      <meta property="article:modified_time" content={!Number.isNaN(lastEditedDate.getTime()) ? lastEditedDate.toISOString() : pubDate.toISOString()}/>
      <meta property="article:expiration_time" content=""/>
      <meta property="article:section" content="Technology"/>
      <meta property="article:tags" content=""/>

      <article>
        <header>
          <img src={metadata.header.thumbnail}/>
          <div>
            <h1>{metadata.header.title}</h1>
            <h2>{metadata.header.subtitle}</h2>
            <i>Published {pubDate.toLocaleDateString()}.{!Number.isNaN(lastEditedDate.getTime()) ? ` last edited ${lastEditedDate.toLocaleDateString()}.` : ""}</i>

          </div>
        </header>
        <Project/>
      </article>

      {gallery != undefined ? <><h2>Gallery</h2><div className="gallery">{gallery}</div></> : undefined}
    </main>
}
