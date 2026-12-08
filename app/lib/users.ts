import type { Role } from "./roles";
import { isRole } from "./roles";

export type User = {
	id: string;
	email: string;
	name: string | null;
	pictureUrl: string | null;
	role: Role;
	createdAt: string;
	updatedAt: string;
};

type UserRow = {
	id: string;
	email: string;
	name: string | null;
	picture_url: string | null;
	role: string;
	created_at: string;
	updated_at: string;
};

function mapUser(row: UserRow): User {
	if (!isRole(row.role)) {
		throw new Error(`Invalid role in database: ${row.role}`);
	}

	return {
		id: row.id,
		email: row.email,
		name: row.name,
		pictureUrl: row.picture_url,
		role: row.role,
		createdAt: row.created_at,
		updatedAt: row.updated_at,
	};
}

export async function findUserByEmail(
	db: D1Database,
	email: string,
): Promise<User | null> {
	const row = await db
		.prepare(
			`SELECT id, email, name, picture_url, role, created_at, updated_at
			 FROM users WHERE email = ? COLLATE NOCASE`,
		)
		.bind(email.trim().toLowerCase())
		.first<UserRow>();

	return row ? mapUser(row) : null;
}

export async function findUserById(
	db: D1Database,
	id: string,
): Promise<User | null> {
	const row = await db
		.prepare(
			`SELECT id, email, name, picture_url, role, created_at, updated_at
			 FROM users WHERE id = ?`,
		)
		.bind(id)
		.first<UserRow>();

	return row ? mapUser(row) : null;
}

export async function listUsers(db: D1Database): Promise<User[]> {
	const result = await db
		.prepare(
			`SELECT id, email, name, picture_url, role, created_at, updated_at
			 FROM users
			 ORDER BY
			 	CASE role WHEN 'owner' THEN 0 ELSE 1 END,
			 	email COLLATE NOCASE`,
		)
		.all<UserRow>();

	return (result.results ?? []).map(mapUser);
}

export async function updateUserProfile(
	db: D1Database,
	userId: string,
	profile: { name: string | null; pictureUrl: string | null },
): Promise<void> {
	await db
		.prepare(
			`UPDATE users
			 SET name = ?, picture_url = ?, updated_at = datetime('now')
			 WHERE id = ?`,
		)
		.bind(profile.name, profile.pictureUrl, userId)
		.run();
}

export async function createUser(
	db: D1Database,
	input: { email: string; role: Role; name?: string | null },
): Promise<User> {
	const id = crypto.randomUUID();
	const email = input.email.trim().toLowerCase();

	await db
		.prepare(
			`INSERT INTO users (id, email, name, role)
			 VALUES (?, ?, ?, ?)`,
		)
		.bind(id, email, input.name ?? null, input.role)
		.run();

	const user = await findUserById(db, id);
	if (!user) throw new Error("Failed to create user");
	return user;
}

export async function updateUserRole(
	db: D1Database,
	userId: string,
	role: Role,
): Promise<void> {
	await db
		.prepare(
			`UPDATE users SET role = ?, updated_at = datetime('now') WHERE id = ?`,
		)
		.bind(role, userId)
		.run();
}

export async function deleteUser(db: D1Database, userId: string): Promise<void> {
	await db.prepare(`DELETE FROM users WHERE id = ?`).bind(userId).run();
}

export async function countOwners(db: D1Database): Promise<number> {
	const row = await db
		.prepare(`SELECT COUNT(*) AS count FROM users WHERE role = 'owner'`)
		.first<{ count: number }>();
	return row?.count ?? 0;
}
