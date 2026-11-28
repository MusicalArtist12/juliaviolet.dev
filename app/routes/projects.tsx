import type { Route } from "./+types/projects";

const projects: Record<string, MarkdownFile> = import.meta.glob('../../data/projects/*.md', { eager: true });

const getFilename = (filePath: string): string => {
  return filePath.split(/[\\/]/).pop() ?? "";
};

export default function Page() {
  const p_nodes = Object.values(projects).map((x, idx) => {
    const name = getFilename(x.path).replace(".md", "")
    console.log(name)
    return <div key={name}><a href={`/projects/${name}`}>{x.metadata.header.title}</a></div>
  })
  return <main>
    {p_nodes}
  </main>
}
