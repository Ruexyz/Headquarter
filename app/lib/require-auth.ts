import { redirect } from "react-router";
import type { Role } from "./roles";
import { canManageUsers } from "./roles";
import type { AuthSession } from "./session";
import { getSessionUser } from "./session";

export async function requireUser(
	db: D1Database,
	request: Request,
): Promise<AuthSession> {
	const session = await getSessionUser(db, request);
	if (!session) {
		const next = new URL(request.url).pathname;
		const login = next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`;
		throw redirect(login);
	}
	return session;
}

export async function requireOwner(
	db: D1Database,
	request: Request,
): Promise<AuthSession> {
	const session = await requireUser(db, request);
	if (!canManageUsers(session.user.role)) {
		throw redirect("/");
	}
	return session;
}

export function assertRole(role: string): asserts role is Role {
	if (role !== "owner" && role !== "admin") {
		throw new Response("Invalid role", { status: 400 });
	}
}
