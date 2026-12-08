import { env } from "cloudflare:workers";
import { redirect } from "react-router";
import { isDevLoginEnabled } from "~/lib/auth";
import { OWNER_EMAIL } from "~/lib/roles";
import { createSession, sessionCookieHeader } from "~/lib/session";
import { findUserByEmail } from "~/lib/users";
import type { Route } from "./+types/auth.dev";

/**
 * Local-only helper: creates a session for the seed owner without Google.
 * Enabled only when DEV + AUTH_DEV_LOGIN=1 in .dev.vars.
 */
export async function loader({ request }: Route.LoaderArgs) {
	if (!isDevLoginEnabled(env)) {
		throw new Response("Not found", { status: 404 });
	}

	const user = await findUserByEmail(env.DB, OWNER_EMAIL);
	if (!user) {
		throw redirect("/login?error=seed_missing");
	}

	const sessionId = await createSession(env.DB, user.id);
	return redirect("/", {
		headers: {
			"Set-Cookie": sessionCookieHeader(sessionId, request),
		},
	});
}
