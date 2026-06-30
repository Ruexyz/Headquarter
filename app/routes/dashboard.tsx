import type { Route } from "./+types/dashboard";
import { ArrowUpRight, CheckSquare, FolderKanban, StickyNote } from "lucide-react";
import { Link } from "react-router";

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
import {
	SAMPLE_NOTES,
	SAMPLE_PROJECTS,
	SAMPLE_TASKS,
	formatDate,
	priorityLabel,
	statusLabel,
} from "~/lib/data";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Dashboard · Headquarter" },
		{ name: "description", content: "Panoramica del tuo lavoro" },
	];
}

export default function Dashboard() {
	const openTasks = SAMPLE_TASKS.filter((task) => task.status !== "done");
	const inProgress = SAMPLE_TASKS.filter((task) => task.status === "in_progress");
	const done = SAMPLE_TASKS.filter((task) => task.status === "done");

	return (
		<PageShell
			title="Dashboard"
			description="Panoramica di task, progetti e note."
		>
			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<StatCard
					label="Task aperti"
					value={openTasks.length}
					icon={<CheckSquare className="size-4" />}
				/>
				<StatCard
					label="In corso"
					value={inProgress.length}
					icon={<CheckSquare className="size-4" />}
				/>
				<StatCard
					label="Progetti"
					value={SAMPLE_PROJECTS.length}
					icon={<FolderKanban className="size-4" />}
				/>
				<StatCard
					label="Note"
					value={SAMPLE_NOTES.length}
					icon={<StickyNote className="size-4" />}
				/>
			</div>

			<div className="mt-8 grid gap-6 xl:grid-cols-3">
				<Card className="border-border bg-card/80 backdrop-blur-sm xl:col-span-2">
					<CardHeader className="flex flex-row items-center justify-between">
						<div>
							<CardTitle>Task recenti</CardTitle>
							<CardDescription>Le attività che richiedono attenzione</CardDescription>
						</div>
						<Button variant="outline" size="sm" render={<Link to="/tasks" />}>
							Vedi tutti
							<ArrowUpRight className="size-3.5" />
						</Button>
					</CardHeader>
					<CardContent className="space-y-3">
						{openTasks.map((task) => (
							<div
								key={task.id}
								className="flex items-center justify-between gap-4 rounded-md border border-border bg-background/50 px-4 py-3"
							>
								<div className="min-w-0">
									<p className="truncate font-medium text-sm">{task.title}</p>
									<p className="text-muted-foreground text-xs">
										{statusLabel(task.status)}
										{task.dueDate ? ` · ${formatDate(task.dueDate)}` : ""}
									</p>
								</div>
								<Badge variant="outline">{priorityLabel(task.priority)}</Badge>
							</div>
						))}
					</CardContent>
				</Card>

				<Card className="border-border bg-card/80 backdrop-blur-sm">
					<CardHeader>
						<CardTitle>Completati</CardTitle>
						<CardDescription>{done.length} task chiusi</CardDescription>
					</CardHeader>
					<CardContent className="space-y-3">
						{done.map((task) => (
							<div key={task.id} className="text-sm">
								<p className="text-muted-foreground line-through">{task.title}</p>
							</div>
						))}
					</CardContent>
				</Card>
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<Card className="border-border bg-card/80 backdrop-blur-sm">
					<CardHeader className="flex flex-row items-center justify-between">
						<div>
							<CardTitle>Progetti attivi</CardTitle>
							<CardDescription>Workspace in corso</CardDescription>
						</div>
						<Button variant="outline" size="sm" render={<Link to="/projects" />}>
							Apri
							<ArrowUpRight className="size-3.5" />
						</Button>
					</CardHeader>
					<CardContent className="space-y-3">
						{SAMPLE_PROJECTS.map((project) => (
							<div
								key={project.id}
								className="flex items-start justify-between gap-4 rounded-md border border-border px-4 py-3"
							>
								<div>
									<p className="font-medium text-sm">{project.name}</p>
									<p className="text-muted-foreground text-xs">{project.description}</p>
								</div>
								<Badge variant="secondary">{project.taskCount} task</Badge>
							</div>
						))}
					</CardContent>
				</Card>

				<Card className="border-border bg-card/80 backdrop-blur-sm">
					<CardHeader className="flex flex-row items-center justify-between">
						<div>
							<CardTitle>Note recenti</CardTitle>
							<CardDescription>Pensieri e documentazione</CardDescription>
						</div>
						<Button variant="outline" size="sm" render={<Link to="/notes" />}>
							Apri
							<ArrowUpRight className="size-3.5" />
						</Button>
					</CardHeader>
					<CardContent className="space-y-3">
						{SAMPLE_NOTES.map((note) => (
							<div key={note.id} className="rounded-md border border-border px-4 py-3">
								<p className="font-medium text-sm">{note.title}</p>
								<p className="mt-1 line-clamp-2 text-muted-foreground text-xs">
									{note.content}
								</p>
							</div>
						))}
					</CardContent>
				</Card>
			</div>
		</PageShell>
	);
}

function StatCard({
	label,
	value,
	icon,
}: {
	label: string;
	value: number;
	icon: React.ReactNode;
}) {
	return (
		<Card className="border-border bg-card/80 backdrop-blur-sm">
			<CardHeader className="flex flex-row items-center justify-between pb-2">
				<CardDescription>{label}</CardDescription>
				<div className="text-muted-foreground">{icon}</div>
			</CardHeader>
			<CardContent>
				<p className="font-semibold text-3xl tracking-tight">{value}</p>
			</CardContent>
		</Card>
	);
}
