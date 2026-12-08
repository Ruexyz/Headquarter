-- Authorized users (Google email allowlist + roles)
CREATE TABLE users (
	id TEXT PRIMARY KEY NOT NULL,
	email TEXT NOT NULL UNIQUE COLLATE NOCASE,
	name TEXT,
	picture_url TEXT,
	role TEXT NOT NULL CHECK (role IN ('owner', 'admin')),
	created_at TEXT NOT NULL DEFAULT (datetime('now')),
	updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX users_role_idx ON users (role);

-- Server-side sessions
CREATE TABLE sessions (
	id TEXT PRIMARY KEY NOT NULL,
	user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
	expires_at TEXT NOT NULL,
	created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX sessions_user_id_idx ON sessions (user_id);
CREATE INDEX sessions_expires_at_idx ON sessions (expires_at);

-- Bootstrap: only this Google account can access until an owner invites others
INSERT INTO users (id, email, name, role)
VALUES (
	'owner_matteo',
	'matteoriffeser@gmail.com',
	'Matteo',
	'owner'
);
