import type { Route } from "./+types/notes";
import { Plus } from "lucide-react";

import { PageShell } from "~/components/layout/app-shell";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { SAMPLE_NOTES, SAMPLE_PROJECTS, formatDate } from "~/lib/data";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Notes · Headquarter" },
		{ name: "description", content: "Documentazione e appunti" },
	];
}

export default function Notes() {
	return (
		<PageShell
			title="Notes"
			description="Appunti, idee e documentazione collegata ai progetti."
		>
			<div className="mb-6 flex justify-end">
				<Button>
					<Plus className="size-4" />
					Nuova nota
				</Button>
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				{SAMPLE_NOTES.map((note) => {
					const project = SAMPLE_PROJECTS.find((p) => p.id === note.projectId);

					return (
						<Card
							key={note.id}
							className="border-border bg-card/80 backdrop-blur-sm transition-colors hover:border-foreground/20"
						>
							<CardHeader>
								<div className="flex items-start justify-between gap-3">
									<CardTitle className="text-base">{note.title}</CardTitle>
									<span className="shrink-0 text-muted-foreground text-xs">
										{formatDate(note.updatedAt)}
									</span>
								</div>
								{project ? <Badge variant="secondary">{project.name}</Badge> : null}
							</CardHeader>
							<CardContent>
								<CardDescription className="line-clamp-4 text-sm leading-relaxed">
									{note.content}
								</CardDescription>
							</CardContent>
						</Card>
					);
				})}
			</div>
		</PageShell>
	);
}
