import {
	type RouteConfig,
	index,
	route,
} from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("login", "routes/login.tsx"),
	route("admin", "routes/admin.tsx"),
	route("auth/google", "routes/auth.google.ts"),
	route("auth/callback", "routes/auth.callback.ts"),
	route("auth/logout", "routes/auth.logout.ts"),
	route("auth/dev", "routes/auth.dev.ts"),
] satisfies RouteConfig;
