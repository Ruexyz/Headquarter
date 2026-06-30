import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";

import { TooltipProvider } from "~/components/ui/tooltip";
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
	{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
	{ rel: "manifest", href: "/manifest.webmanifest" },
	{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
	{ name: "theme-color", content: "#141414" },
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="it" className="dark">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="apple-mobile-web-app-capable" content="yes" />
				<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
				<Meta />
				<Links />
			</head>
			<body>
				<TooltipProvider>{children}</TooltipProvider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Errore";
	let details = "Si è verificato un errore imprevisto.";

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Errore";
		details =
			error.status === 404
				? "La pagina richiesta non esiste."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
	}

	return (
		<main className="container mx-auto flex min-h-dvh flex-col items-center justify-center p-6 text-center">
			<h1 className="page-title">{message}</h1>
			<p className="page-description mt-2">{details}</p>
		</main>
	);
}
