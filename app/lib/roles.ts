export const ROLES = ["owner", "admin"] as const;

export type Role = (typeof ROLES)[number];

export const OWNER_EMAIL = "matteoriffeser@gmail.com";

export function isRole(value: string): value is Role {
	return (ROLES as readonly string[]).includes(value);
}

export function canManageUsers(role: Role): boolean {
	return role === "owner";
}
