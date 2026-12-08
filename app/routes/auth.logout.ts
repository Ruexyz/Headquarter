import { env } from "cloudflare:workers";
import { redirect } from "react-router";
import { parseCookies } from "~/lib/cookies";
import {
	SESSION_COOKIE,
	clearSessionCookieHeader,
	deleteSession,
} from "~/lib/session";
import type { Route } from "./+types/auth.logout";

export async function action({ request }: Route.ActionArgs) {
	const cookies = parseCookies(request.headers.get("cookie"));
	const sessionId = cookies.get(SESSION_COOKIE);
	if (sessionId) {
		await deleteSession(env.DB, sessionId);
	}

	return redirect("/login", {
		headers: {
			"Set-Cookie": clearSessionCookieHeader(request),
		},
	});
}

export async function loader({ request }: Route.LoaderArgs) {
	const cookies = parseCookies(request.headers.get("cookie"));
	const sessionId = cookies.get(SESSION_COOKIE);
	if (sessionId) {
		await deleteSession(env.DB, sessionId);
	}

	return redirect("/login", {
		headers: {
			"Set-Cookie": clearSessionCookieHeader(request),
		},
	});
}
