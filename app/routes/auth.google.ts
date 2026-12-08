import { env } from "cloudflare:workers";
import { redirect } from "react-router";
import {
	createGoogleClient,
	createOAuthCookies,
	hasGoogleCredentials,
} from "~/lib/auth";
import type { Route } from "./+types/auth.google";

export async function loader({ request }: Route.LoaderArgs) {
	if (!hasGoogleCredentials(env)) {
		throw redirect("/login?error=oauth_not_configured");
	}

	const google = createGoogleClient(request, env);
	const { state, codeVerifier, headers } = createOAuthCookies(request);
	const url = google.createAuthorizationURL(state, codeVerifier, [
		"openid",
		"email",
		"profile",
	]);
	url.searchParams.set("prompt", "select_account");

	return redirect(url.toString(), {
		headers: headers.map((cookie) => ["Set-Cookie", cookie]),
	});
}
