import type { Route } from "./+types/projects";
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
import { SAMPLE_PROJECTS, formatDate } from "~/lib/data";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Projects · Headquarter" },
		{ name: "description", content: "I tuoi workspace e iniziative" },
	];
}

export default function Projects() {
	return (
		<PageShell
			title="Projects"
			description="Workspace per organizzare task, note e contesto."
		>
			<div className="mb-6 flex justify-end">
				<Button>
					<Plus className="size-4" />
					Nuovo progetto
				</Button>
			</div>

			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{SAMPLE_PROJECTS.map((project) => (
					<Card
						key={project.id}
						className="border-border bg-card/80 backdrop-blur-sm transition-colors hover:border-foreground/20"
					>
						<CardHeader>
							<div className="flex items-center gap-2">
								<span
									className="size-2.5 rounded-full"
									style={{ backgroundColor: project.color }}
								/>
								<CardTitle className="text-base">{project.name}</CardTitle>
							</div>
							<CardDescription>{project.description}</CardDescription>
						</CardHeader>
						<CardContent className="flex items-center justify-between">
							<Badge variant="secondary">{project.taskCount} task</Badge>
							<span className="text-muted-foreground text-xs">
								Agg. {formatDate(project.updatedAt)}
							</span>
						</CardContent>
					</Card>
				))}
			</div>
		</PageShell>
	);
}
