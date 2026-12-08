import { env } from "cloudflare:workers";
import { Form, Link } from "react-router";
import { canManageUsers } from "~/lib/roles";
import { requireUser } from "~/lib/require-auth";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Headquarter" },
		{ name: "description", content: "Personal work OS" },
	];
}

export async function loader({ request }: Route.LoaderArgs) {
	const { user } = await requireUser(env.DB, request);
	return {
		user: {
			email: user.email,
			name: user.name,
			pictureUrl: user.pictureUrl,
			role: user.role,
		},
		canManageUsers: canManageUsers(user.role),
	};
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
	const { user, canManageUsers: isOwner } = loaderData;

	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-10 px-6 py-12">
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<p className="text-sm font-medium tracking-[0.14em] text-[var(--color-clay)] uppercase">
						Headquarter
					</p>
					<h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
						Ciao{user.name ? `, ${user.name}` : ""}
					</h1>
					<p className="mt-1 text-[var(--color-olive)] dark:text-[var(--color-border-strong)]">
						{user.email} · ruolo{" "}
						<span className="font-medium text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
							{user.role}
						</span>
					</p>
				</div>
				<div className="flex items-center gap-3">
					{user.pictureUrl ? (
						<img
							src={user.pictureUrl}
							alt=""
							className="h-10 w-10 rounded-full border border-[var(--color-border)]"
							referrerPolicy="no-referrer"
						/>
					) : null}
					<Form method="post" action="/auth/logout">
						<button type="submit" className="hq-btn-ghost px-3 py-2">
							Esci
						</button>
					</Form>
				</div>
			</header>

			<section className="hq-card p-6">
				<h2 className="text-lg font-semibold text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
					Accesso
				</h2>
				<p className="mt-2 text-sm text-[var(--color-olive)] dark:text-[var(--color-border-strong)]">
					L&apos;app è protetta da Google login. Solo gli utenti presenti in
					database possono entrare. Solo gli{" "}
					<span className="font-medium text-[var(--color-ink)] dark:text-[var(--color-ivory)]">
						owner
					</span>{" "}
					possono invitare altri owner o admin.
				</p>
				{isOwner ? (
					<p className="mt-5">
						<Link to="/admin" className="hq-btn-clay">
							Gestisci utenti
						</Link>
					</p>
				) : (
					<p className="mt-4 text-sm text-[var(--color-stone)]">
						Sei admin: puoi usare l&apos;app, ma non gestire i ruoli.
					</p>
				)}
			</section>
		</main>
	);
}
