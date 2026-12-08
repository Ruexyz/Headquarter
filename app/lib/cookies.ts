export function parseCookies(header: string | null): Map<string, string> {
	const cookies = new Map<string, string>();
	if (!header) return cookies;

	for (const part of header.split(";")) {
		const index = part.indexOf("=");
		if (index === -1) continue;
		const name = part.slice(0, index).trim();
		const value = part.slice(index + 1).trim();
		if (!name) continue;
		cookies.set(name, decodeURIComponent(value));
	}

	return cookies;
}

export function serializeCookie(
	name: string,
	value: string,
	options: {
		path?: string;
		httpOnly?: boolean;
		secure?: boolean;
		sameSite?: "Lax" | "Strict" | "None";
		maxAge?: number;
		expires?: Date;
	} = {},
): string {
	const parts = [`${name}=${encodeURIComponent(value)}`];
	parts.push(`Path=${options.path ?? "/"}`);
	if (options.httpOnly !== false) parts.push("HttpOnly");
	if (options.secure) parts.push("Secure");
	parts.push(`SameSite=${options.sameSite ?? "Lax"}`);
	if (typeof options.maxAge === "number") {
		parts.push(`Max-Age=${Math.max(0, Math.floor(options.maxAge))}`);
	}
	if (options.expires) {
		parts.push(`Expires=${options.expires.toUTCString()}`);
	}
	return parts.join("; ");
}

export function clearCookie(name: string, secure: boolean): string {
	return serializeCookie(name, "", {
		maxAge: 0,
		expires: new Date(0),
		secure,
	});
}
