import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="it">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" content="#FAF9F5" />
				<Meta />
				<Links />
			</head>
			<body className="min-h-dvh antialiased">
				{children}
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
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Errore";
		details =
			error.status === 404
				? "La pagina richiesta non esiste."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center gap-3 px-6 py-16">
			<p className="text-sm font-medium tracking-wide text-[var(--color-clay)] uppercase">
				Headquarter
			</p>
			<h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
				{message}
			</h1>
			<p className="text-[var(--color-olive)] dark:text-[var(--color-border-strong)]">
				{details}
			</p>
			{stack ? (
				<pre className="hq-card mt-4 overflow-x-auto p-4 text-xs">
					<code>{stack}</code>
				</pre>
			) : null}
		</main>
	);
}
