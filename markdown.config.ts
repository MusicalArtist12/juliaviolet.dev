import remarkGfm from 'remark-gfm'

export default {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
    components: {
        h1: "h3",
        h2: "h4",
        h3: "h5"
    }
}