import type { Route } from "./+types/tasks";
import { Plus } from "lucide-react";

import { PageShell } from "~/components/layout/app-shell";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import {
	SAMPLE_PROJECTS,
	SAMPLE_TASKS,
	formatDate,
	priorityLabel,
	statusLabel,
	type TaskStatus,
} from "~/lib/data";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Tasks · Headquarter" },
		{ name: "description", content: "Gestisci le tue attività" },
	];
}

const STATUS_ORDER: TaskStatus[] = ["todo", "in_progress", "done"];

export default function Tasks() {
	const grouped = STATUS_ORDER.map((status) => ({
		status,
		label: statusLabel(status),
		tasks: SAMPLE_TASKS.filter((task) => task.status === status),
	}));

	return (
		<PageShell
			title="Tasks"
			description="Organizza il lavoro per stato e priorità."
		>
			<div className="mb-6 flex justify-end">
				<Button>
					<Plus className="size-4" />
					Nuovo task
				</Button>
			</div>

			<div className="grid gap-6 lg:grid-cols-3">
				{grouped.map((column) => (
					<section key={column.status} className="flex flex-col gap-3">
						<div className="flex items-center justify-between">
							<h2 className="font-medium text-sm">{column.label}</h2>
							<Badge variant="secondary">{column.tasks.length}</Badge>
						</div>

						{column.tasks.map((task) => {
							const project = SAMPLE_PROJECTS.find((p) => p.id === task.projectId);

							return (
								<article
									key={task.id}
									className="rounded-md border border-border bg-card/80 p-4 backdrop-blur-sm"
								>
									<div className="flex items-start gap-3">
										<Checkbox checked={task.status === "done"} />
										<div className="min-w-0 flex-1">
											<p className="font-medium text-sm leading-snug">{task.title}</p>
											<div className="mt-3 flex flex-wrap items-center gap-2">
												<Badge variant="outline">{priorityLabel(task.priority)}</Badge>
												{project ? (
													<Badge variant="secondary">{project.name}</Badge>
												) : null}
												{task.dueDate ? (
													<span className="text-muted-foreground text-xs">
														{formatDate(task.dueDate)}
													</span>
												) : null}
											</div>
										</div>
									</div>
								</article>
							);
						})}
					</section>
				))}
			</div>
		</PageShell>
	);
}
