import { env } from "cloudflare:workers";
import { Form, Link, data, redirect } from "react-router";
import { ROLES, isRole } from "~/lib/roles";
import { requireOwner } from "~/lib/require-auth";
import {
	countOwners,
	createUser,
	deleteUser,
	findUserByEmail,
	findUserById,
	listUsers,
	updateUserRole,
} from "~/lib/users";
import type { Route } from "./+types/admin";

export function meta({}: Route.MetaArgs) {
	return [{ title: "Utenti · Headquarter" }];
}

export async function loader({ request }: Route.LoaderArgs) {
	const { user } = await requireOwner(env.DB, request);
	const users = await listUsers(env.DB);
	return {
		viewerId: user.id,
		users: users.map((entry) => ({
			id: entry.id,
			email: entry.email,
			name: entry.name,
			role: entry.role,
			createdAt: entry.createdAt,
		})),
	};
}

export async function action({ request }: Route.ActionArgs) {
	const { user: actor } = await requireOwner(env.DB, request);
	const form = await request.formData();
	const intent = String(form.get("intent") ?? "");

	switch (intent) {
		case "create": {
			const email = String(form.get("email") ?? "")
				.trim()
				.toLowerCase();
			const roleValue = String(form.get("role") ?? "");
			if (!email || !email.includes("@")) {
				return data({ error: "Email non valida." }, { status: 400 });
			}
			if (!isRole(roleValue)) {
				return data({ error: "Ruolo non valido." }, { status: 400 });
			}
			const existing = await findUserByEmail(env.DB, email);
			if (existing) {
				return data({ error: "Utente già presente." }, { status: 409 });
			}
			await createUser(env.DB, { email, role: roleValue });
			return redirect("/admin");
		}
		case "update-role": {
			const userId = String(form.get("userId") ?? "");
			const roleValue = String(form.get("role") ?? "");
			if (!userId || !isRole(roleValue)) {
				return data({ error: "Richiesta non valida." }, { status: 400 });
			}
			const target = await findUserById(env.DB, userId);
			if (!target) {
				return data({ error: "Utente non trovato." }, { status: 404 });
			}
			if (target.role === "owner" && roleValue !== "owner") {
				const owners = await countOwners(env.DB);
				if (owners <= 1) {
					return data(
						{ error: "Deve restare almeno un owner." },
						{ status: 400 },
					);
				}
			}
			await updateUserRole(env.DB, userId, roleValue);
			return redirect("/admin");
		}
		case "delete": {
			const userId = String(form.get("userId") ?? "");
			const target = await findUserById(env.DB, userId);
			if (!target) {
				return data({ error: "Utente non trovato." }, { status: 404 });
			}
			if (target.id === actor.id) {
				return data(
					{ error: "Non puoi rimuovere te stesso." },
					{ status: 400 },
				);
			}
			if (target.role === "owner") {
				const owners = await countOwners(env.DB);
				if (owners <= 1) {
					return data(
						{ error: "Deve restare almeno un owner." },
						{ status: 400 },
					);
				}
			}
			await deleteUser(env.DB, userId);
			return redirect("/admin");
		}
		default:
			return data({ error: "Azione non supportata." }, { status: 400 });
	}
}

export default function AdminPage({
	loaderData,
	actionData,
}: Route.ComponentProps) {
	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-8 px-6 py-12">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="text-sm font-medium tracking-[0.14em] text-[var(--color-clay)] uppercase">
						Owner
					</p>
					<h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
						Gestione utenti
					</h1>
					<p className="mt-1 text-sm text-[var(--color-olive)] dark:text-[var(--color-border-strong)]">
						Solo gli owner possono aggiungere owner o admin.
					</p>
				</div>
				<Link
					to="/"
					className="text-sm font-medium text-[var(--color-clay)] underline-offset-4 hover:underline"
				>
					Torna alla home
				</Link>
			</header>

			{actionData && "error" in actionData && actionData.error ? (
				<p role="alert" className="hq-alert-error">
					{actionData.error}
				</p>
			) : null}

			<section className="hq-card p-6">
				<h2 className="text-lg font-semibold text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
					Invita utente
				</h2>
				<Form method="post" className="mt-4 flex flex-col gap-3 sm:flex-row">
					<input type="hidden" name="intent" value="create" />
					<input
						type="email"
						name="email"
						required
						placeholder="email@dominio.com"
						className="hq-input min-w-0 flex-1"
					/>
					<select
						name="role"
						defaultValue="admin"
						className="hq-select"
					>
						{ROLES.map((role) => (
							<option key={role} value={role}>
								{role}
							</option>
						))}
					</select>
					<button type="submit" className="hq-btn-clay">
						Aggiungi
					</button>
				</Form>
			</section>

			<section className="hq-card overflow-hidden">
				<table className="w-full text-left text-sm">
					<thead className="bg-[var(--color-cream)] text-[var(--color-olive)] dark:bg-[var(--color-ink)] dark:text-[var(--color-border-strong)]">
						<tr>
							<th className="px-4 py-3 font-medium">Utente</th>
							<th className="px-4 py-3 font-medium">Ruolo</th>
							<th className="px-4 py-3 font-medium">Azioni</th>
						</tr>
					</thead>
					<tbody>
						{loaderData.users.map((user) => (
							<tr
								key={user.id}
								className="border-t border-[var(--color-sand)] dark:border-[var(--color-ink-soft)]"
							>
								<td className="px-4 py-3">
									<div className="font-medium text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
										{user.name ?? "—"}
									</div>
									<div className="text-[var(--color-stone)]">{user.email}</div>
								</td>
								<td className="px-4 py-3 align-top">
									<Form method="post" className="flex items-center gap-2">
										<input type="hidden" name="intent" value="update-role" />
										<input type="hidden" name="userId" value={user.id} />
										<select
											name="role"
											defaultValue={user.role}
											className="hq-select py-1"
										>
											{ROLES.map((role) => (
												<option key={role} value={role}>
													{role}
												</option>
											))}
										</select>
										<button
											type="submit"
											className="text-xs font-medium text-[var(--color-clay)] underline-offset-2 hover:underline"
										>
											Salva
										</button>
									</Form>
								</td>
								<td className="px-4 py-3 align-top">
									{user.id === loaderData.viewerId ? (
										<span className="text-xs text-[var(--color-stone)]">Tu</span>
									) : (
										<Form method="post">
											<input type="hidden" name="intent" value="delete" />
											<input type="hidden" name="userId" value={user.id} />
											<button
												type="submit"
												className="text-xs font-medium text-[var(--color-danger)] underline-offset-2 hover:underline"
											>
												Rimuovi
											</button>
										</Form>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
		</main>
	);
}
