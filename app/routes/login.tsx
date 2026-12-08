import { env } from "cloudflare:workers";
import { Form, Link, redirect } from "react-router";
import { hasGoogleCredentials, isDevLoginEnabled } from "~/lib/auth";
import { getSessionUser } from "~/lib/session";
import type { Route } from "./+types/login";

const ERROR_MESSAGES: Record<string, string> = {
	oauth_not_configured:
		"Google OAuth non è configurato. Imposta GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET.",
	oauth_denied: "Accesso Google annullato.",
	oauth_invalid: "Richiesta OAuth non valida.",
	oauth_state: "Stato OAuth non valido. Riprova.",
	oauth_token: "Token Google mancante.",
	oauth_failed: "Autenticazione Google non riuscita.",
	email_unverified: "L'email Google non è verificata.",
	not_allowed:
		"Questo account non è autorizzato. Solo gli utenti invitati da un owner possono accedere.",
	seed_missing: "Owner seed assente nel database.",
};

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Accedi · Headquarter" },
		{ name: "description", content: "Accedi con Google" },
	];
}

export async function loader({ request }: Route.LoaderArgs) {
	const session = await getSessionUser(env.DB, request);
	if (session) throw redirect("/");

	const url = new URL(request.url);
	const errorKey = url.searchParams.get("error");
	return {
		error: errorKey ? (ERROR_MESSAGES[errorKey] ?? "Errore di accesso.") : null,
		googleReady: hasGoogleCredentials(env),
		devLogin: isDevLoginEnabled(env),
	};
}

export default function LoginPage({ loaderData }: Route.ComponentProps) {
	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-8 px-6 py-12">
			<div className="space-y-3">
				<p className="text-sm font-medium tracking-[0.14em] text-[var(--color-clay)] uppercase">
					Headquarter
				</p>
				<h1 className="text-4xl font-semibold tracking-tight text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
					Accedi
				</h1>
				<p className="text-[var(--color-olive)] dark:text-[var(--color-border-strong)]">
					Solo gli account invitati da un owner possono entrare. L&apos;owner
					iniziale è{" "}
					<span className="font-medium text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
						matteoriffeser@gmail.com
					</span>
					.
				</p>
			</div>

			{loaderData.error ? (
				<p role="alert" className="hq-alert-error">
					{loaderData.error}
				</p>
			) : null}

			<div className="space-y-3">
				{loaderData.googleReady ? (
					<Link to="/auth/google" className="hq-btn-clay w-full">
						Continua con Google
					</Link>
				) : (
					<p className="hq-alert-warn">
						Configura le credenziali Google OAuth per abilitare il login.
					</p>
				)}

				{loaderData.devLogin ? (
					<Form method="get" action="/auth/dev">
						<button type="submit" className="hq-btn-ghost w-full">
							Dev login (owner seed)
						</button>
					</Form>
				) : null}
			</div>
		</main>
	);
}
