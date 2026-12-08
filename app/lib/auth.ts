import {
	Google,
	decodeIdToken,
	generateCodeVerifier,
	generateState,
} from "arctic";
import { clearCookie, parseCookies, serializeCookie } from "./cookies";
import { isSecureRequest } from "./session";

export const OAUTH_STATE_COOKIE = "hq_oauth_state";
export const OAUTH_VERIFIER_COOKIE = "hq_oauth_verifier";

export type GoogleIdTokenClaims = {
	sub: string;
	email?: string;
	email_verified?: boolean;
	name?: string;
	picture?: string;
};

export type AuthEnv = {
	GOOGLE_CLIENT_ID?: string;
	GOOGLE_CLIENT_SECRET?: string;
	SESSION_SECRET?: string;
	AUTH_DEV_LOGIN?: string;
	APP_URL?: string;
};

export function hasGoogleCredentials(env: AuthEnv): boolean {
	return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

export function getAppOrigin(request: Request, env: AuthEnv): string {
	if (env.APP_URL) return env.APP_URL.replace(/\/$/, "");
	return new URL(request.url).origin;
}

export function createGoogleClient(request: Request, env: AuthEnv): Google {
	if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
		throw new Error("Google OAuth is not configured");
	}

	const redirectURI = `${getAppOrigin(request, env)}/auth/callback`;
	return new Google(
		env.GOOGLE_CLIENT_ID,
		env.GOOGLE_CLIENT_SECRET,
		redirectURI,
	);
}

export function createOAuthCookies(
	request: Request,
): { state: string; codeVerifier: string; headers: string[] } {
	const state = generateState();
	const codeVerifier = generateCodeVerifier();
	const secure = isSecureRequest(request);

	return {
		state,
		codeVerifier,
		headers: [
			serializeCookie(OAUTH_STATE_COOKIE, state, {
				httpOnly: true,
				secure,
				sameSite: "Lax",
				maxAge: 60 * 10,
			}),
			serializeCookie(OAUTH_VERIFIER_COOKIE, codeVerifier, {
				httpOnly: true,
				secure,
				sameSite: "Lax",
				maxAge: 60 * 10,
			}),
		],
	};
}

export function readOAuthCookies(request: Request): {
	state: string | null;
	codeVerifier: string | null;
} {
	const cookies = parseCookies(request.headers.get("cookie"));
	return {
		state: cookies.get(OAUTH_STATE_COOKIE) ?? null,
		codeVerifier: cookies.get(OAUTH_VERIFIER_COOKIE) ?? null,
	};
}

export function clearOAuthCookies(request: Request): string[] {
	const secure = isSecureRequest(request);
	return [
		clearCookie(OAUTH_STATE_COOKIE, secure),
		clearCookie(OAUTH_VERIFIER_COOKIE, secure),
	];
}

export function parseGoogleIdToken(idToken: string): GoogleIdTokenClaims {
	const claims = decodeIdToken(idToken) as GoogleIdTokenClaims;
	return claims;
}

export function isDevLoginEnabled(env: AuthEnv): boolean {
	return import.meta.env.DEV && env.AUTH_DEV_LOGIN === "1";
}
