import type { Route } from "./+types/projects";
import { Link } from "react-router"
import "~/styles/projects.css"

const projects: Record<string, MarkdownFile> = import.meta.glob('../../data/projects/*.md', { eager: true });

const getFilename = (filePath: string): string => {
  return filePath.split(/[\\/]/).pop() ?? "";
};

export default function Projects() {
  const p_nodes = Object.values(projects).map((x, idx) => {
    const name = getFilename(x.path).replace(".md", "")
    return <Link to={`/projects/${name}`} className="linkbox" key={name}>
      <img src={x.metadata.header.thumbnail}/>
      <div className="hover-container">
        <div className="hoverer">
          <h1>
            {x.metadata.header.title}
          </h1>
          <h2>
            {x.metadata.header.subtitle}
          </h2>
          <p>
            {x.metadata.header.publishDate}
          </p>
        </div>
      </div>
    </Link>
  })
  return <main className="projects">
    <title>Projects | Juliaviolet.dev</title>
    <meta property="og:title" content="Projects | Juliaviolet.dev"/>
    <meta name="description" content="I've made things!"/>
    <h1>My Projects!</h1>
    <div className="gallery">
      {p_nodes}
    </div>

  </main>
}
