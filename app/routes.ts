import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("./layout.tsx", [
        index("routes/index.tsx"),
        route("projects", "./routes/projects.tsx"),
        route("projects/:projectName", "./routes/project.tsx"),
        route("contact", "./routes/contact.tsx"),
        route("onion", "./routes/onion.tsx"),
    ])
] satisfies RouteConfig;
