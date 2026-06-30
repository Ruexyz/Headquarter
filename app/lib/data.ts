export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
	id: string;
	title: string;
	status: TaskStatus;
	priority: TaskPriority;
	projectId?: string;
	dueDate?: string;
	createdAt: string;
}

export interface Project {
	id: string;
	name: string;
	description?: string;
	color: string;
	taskCount: number;
	updatedAt: string;
}

export interface Note {
	id: string;
	title: string;
	content: string;
	projectId?: string;
	updatedAt: string;
}

export const NAV_ITEMS = [
	{ title: "Dashboard", href: "/", icon: "LayoutDashboard" as const },
	{ title: "Tasks", href: "/tasks", icon: "CheckSquare" as const },
	{ title: "Projects", href: "/projects", icon: "FolderKanban" as const },
	{ title: "Notes", href: "/notes", icon: "StickyNote" as const },
] as const;

export const SAMPLE_TASKS: Task[] = [
	{
		id: "1",
		title: "Definire roadmap Q3",
		status: "in_progress",
		priority: "high",
		projectId: "p1",
		dueDate: "2026-07-05",
		createdAt: "2026-06-28",
	},
	{
		id: "2",
		title: "Review contratto partner",
		status: "todo",
		priority: "medium",
		projectId: "p2",
		dueDate: "2026-07-10",
		createdAt: "2026-06-29",
	},
	{
		id: "3",
		title: "Aggiornare pitch deck",
		status: "todo",
		priority: "low",
		projectId: "p1",
		createdAt: "2026-06-30",
	},
	{
		id: "4",
		title: "Setup Cloudflare Workers Builds",
		status: "done",
		priority: "high",
		projectId: "p3",
		createdAt: "2026-06-27",
	},
];

export const SAMPLE_PROJECTS: Project[] = [
	{
		id: "p1",
		name: "Headquarter",
		description: "Piattaforma personale di gestione lavoro",
		color: "#ffffff",
		taskCount: 2,
		updatedAt: "2026-06-30",
	},
	{
		id: "p2",
		name: "Rue Ventures",
		description: "Deal flow e portfolio",
		color: "#a3a3a3",
		taskCount: 1,
		updatedAt: "2026-06-29",
	},
	{
		id: "p3",
		name: "Infrastructure",
		description: "Cloudflare, GitHub, DevOps",
		color: "#6b6b6b",
		taskCount: 1,
		updatedAt: "2026-06-28",
	},
];

export const SAMPLE_NOTES: Note[] = [
	{
		id: "n1",
		title: "Headquarter — MVP scope",
		content:
			"Fase 1: Dashboard, Tasks, Projects, Notes. Stack: React Router 8, Cloudflare D1, Base UI.",
		projectId: "p1",
		updatedAt: "2026-06-30",
	},
	{
		id: "n2",
		title: "Meeting investitori",
		content: "Follow-up entro venerdì. Preparare metriche aggiornate.",
		projectId: "p2",
		updatedAt: "2026-06-28",
	},
];

export function formatDate(date: string) {
	return new Intl.DateTimeFormat("it-IT", {
		day: "numeric",
		month: "short",
	}).format(new Date(date));
}

export function priorityLabel(priority: TaskPriority) {
	switch (priority) {
		case "high":
			return "Alta";
		case "medium":
			return "Media";
		case "low":
			return "Bassa";
		default: {
			const _exhaustive: never = priority;
			return _exhaustive;
		}
	}
}

export function statusLabel(status: TaskStatus) {
	switch (status) {
		case "todo":
			return "Da fare";
		case "in_progress":
			return "In corso";
		case "done":
			return "Completato";
		default: {
			const _exhaustive: never = status;
			return _exhaustive;
		}
	}
}
