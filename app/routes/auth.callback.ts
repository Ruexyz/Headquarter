import { env } from "cloudflare:workers";
import { redirect } from "react-router";
import {
	clearOAuthCookies,
	createGoogleClient,
	hasGoogleCredentials,
	parseGoogleIdToken,
	readOAuthCookies,
} from "~/lib/auth";
import {
	createSession,
	sessionCookieHeader,
} from "~/lib/session";
import { findUserByEmail, updateUserProfile } from "~/lib/users";
import type { Route } from "./+types/auth.callback";

export async function loader({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const code = url.searchParams.get("code");
	const state = url.searchParams.get("state");
	const oauthError = url.searchParams.get("error");
	const clearCookies = clearOAuthCookies(request);

	if (oauthError) {
		return redirect("/login?error=oauth_denied", {
			headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
		});
	}

	if (!hasGoogleCredentials(env) || !code || !state) {
		return redirect("/login?error=oauth_invalid", {
			headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
		});
	}

	const { state: storedState, codeVerifier } = readOAuthCookies(request);
	if (!storedState || !codeVerifier || storedState !== state) {
		return redirect("/login?error=oauth_state", {
			headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
		});
	}

	try {
		const google = createGoogleClient(request, env);
		const tokens = await google.validateAuthorizationCode(code, codeVerifier);
		const idToken = tokens.idToken();
		if (!idToken) {
			return redirect("/login?error=oauth_token", {
				headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
			});
		}

		const claims = parseGoogleIdToken(idToken);
		const email = claims.email?.trim().toLowerCase();
		if (!email || claims.email_verified === false) {
			return redirect("/login?error=email_unverified", {
				headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
			});
		}

		const user = await findUserByEmail(env.DB, email);
		if (!user) {
			return redirect("/login?error=not_allowed", {
				headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
			});
		}

		await updateUserProfile(env.DB, user.id, {
			name: claims.name ?? user.name,
			pictureUrl: claims.picture ?? user.pictureUrl,
		});

		const sessionId = await createSession(env.DB, user.id);
		return redirect("/", {
			headers: [
				...clearCookies.map((cookie) => ["Set-Cookie", cookie] as const),
				["Set-Cookie", sessionCookieHeader(sessionId, request)],
			],
		});
	} catch (error) {
		console.error("Google OAuth callback failed", error);
		return redirect("/login?error=oauth_failed", {
			headers: clearCookies.map((cookie) => ["Set-Cookie", cookie]),
		});
	}
}
