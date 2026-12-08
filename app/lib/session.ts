import { clearCookie, parseCookies, serializeCookie } from "./cookies";
import type { User } from "./users";
import { findUserById } from "./users";

export const SESSION_COOKIE = "hq_session";
const SESSION_DAYS = 30;

type SessionRow = {
	id: string;
	user_id: string;
	expires_at: string;
};

export type AuthSession = {
	sessionId: string;
	user: User;
};

function sessionMaxAgeSeconds(): number {
	return SESSION_DAYS * 24 * 60 * 60;
}

function expiresAtIso(from = new Date()): string {
	const expires = new Date(from.getTime() + sessionMaxAgeSeconds() * 1000);
	return expires.toISOString();
}

export function isSecureRequest(request: Request): boolean {
	const url = new URL(request.url);
	if (url.protocol === "https:") return true;
	const forwarded = request.headers.get("x-forwarded-proto");
	return forwarded === "https";
}

export async function createSession(
	db: D1Database,
	userId: string,
): Promise<string> {
	const sessionId = crypto.randomUUID();
	await db
		.prepare(
			`INSERT INTO sessions (id, user_id, expires_at)
			 VALUES (?, ?, ?)`,
		)
		.bind(sessionId, userId, expiresAtIso())
		.run();
	return sessionId;
}

export function sessionCookieHeader(
	sessionId: string,
	request: Request,
): string {
	return serializeCookie(SESSION_COOKIE, sessionId, {
		httpOnly: true,
		secure: isSecureRequest(request),
		sameSite: "Lax",
		maxAge: sessionMaxAgeSeconds(),
	});
}

export function clearSessionCookieHeader(request: Request): string {
	return clearCookie(SESSION_COOKIE, isSecureRequest(request));
}

export async function deleteSession(
	db: D1Database,
	sessionId: string,
): Promise<void> {
	await db.prepare(`DELETE FROM sessions WHERE id = ?`).bind(sessionId).run();
}

export async function getSessionUser(
	db: D1Database,
	request: Request,
): Promise<AuthSession | null> {
	const cookies = parseCookies(request.headers.get("cookie"));
	const sessionId = cookies.get(SESSION_COOKIE);
	if (!sessionId) return null;

	const row = await db
		.prepare(
			`SELECT id, user_id, expires_at
			 FROM sessions
			 WHERE id = ?`,
		)
		.bind(sessionId)
		.first<SessionRow>();

	if (!row) return null;

	if (Date.parse(row.expires_at) <= Date.now()) {
		await deleteSession(db, sessionId);
		return null;
	}

	const user = await findUserById(db, row.user_id);
	if (!user) {
		await deleteSession(db, sessionId);
		return null;
	}

	return { sessionId, user };
}
