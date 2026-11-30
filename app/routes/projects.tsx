import type { Route } from "./+types/projects";
import { Link } from "react-router"

const projects: Record<string, MarkdownFile> = import.meta.glob('../../data/projects/*.md', { eager: true });

const getFilename = (filePath: string): string => {
  return filePath.split(/[\\/]/).pop() ?? "";
};

export default function Projects() {
  const p_nodes = Object.values(projects).map((x, idx) => {
    const name = getFilename(x.path).replace(".md", "")
    return <figure key={name}><Link to={`/projects/${name}`}><img src={x.metadata.header.thumbnail}/></Link></figure>
  })
  return <main>
    <title>Projects | Juliaviolet.dev</title>
    <meta property="og:title" content="Projects | Juliaviolet.dev"/>
    <meta name="description" content="I've made things!"/>
    <h1>My Projects!</h1>
    <div className="gallery">
      {p_nodes}
    </div>

  </main>
}
