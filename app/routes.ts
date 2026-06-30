import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
	layout("routes/app-layout.tsx", [
		index("routes/dashboard.tsx"),
		route("tasks", "routes/tasks.tsx"),
		route("projects", "routes/projects.tsx"),
		route("notes", "routes/notes.tsx"),
	]),
] satisfies RouteConfig;
