import { Link, useLocation } from "react-router";
import {
	CheckSquare,
	FolderKanban,
	LayoutDashboard,
	PanelLeft,
	StickyNote,
} from "lucide-react";

import { NAV_ITEMS } from "~/lib/data";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
	useSidebar,
} from "~/components/ui/sidebar";

const ICONS = {
	LayoutDashboard,
	CheckSquare,
	FolderKanban,
	StickyNote,
} as const;

export function AppSidebar() {
	const location = useLocation();

	return (
		<Sidebar collapsible="icon" variant="sidebar">
			<SidebarHeader className="px-4 py-6">
				<Link
					to="/"
					className="font-semibold text-xl tracking-tight text-foreground transition-opacity hover:opacity-70"
					style={{ letterSpacing: "-0.02em" }}
				>
					headquarter
				</Link>
				<p className="text-muted-foreground text-xs group-data-[collapsible=icon]:hidden">
					Work OS · rue
				</p>
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Navigazione</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							{NAV_ITEMS.map((item) => {
								const Icon = ICONS[item.icon];
								const isActive =
									item.href === "/"
										? location.pathname === "/"
										: location.pathname.startsWith(item.href);

								return (
									<SidebarMenuItem key={item.href}>
										<SidebarMenuButton
											isActive={isActive}
											render={<Link to={item.href} />}
											tooltip={item.title}
										>
											<Icon />
											<span>{item.title}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="p-4 group-data-[collapsible=icon]:hidden">
				<p className="text-muted-foreground text-xs leading-relaxed">
					React Router 8 · Cloudflare · Base UI
				</p>
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}

export function AppHeader({ title, description }: { title: string; description?: string }) {
	const { toggleSidebar } = useSidebar();

	return (
		<header className="flex flex-col gap-4 border-border border-b px-6 py-6 md:flex-row md:items-end md:justify-between">
			<div className="flex items-start gap-3">
				<Button
					variant="ghost"
					size="icon-sm"
					className="mt-0.5 md:hidden"
					onClick={toggleSidebar}
				>
					<PanelLeft className="size-4" />
					<span className="sr-only">Menu</span>
				</Button>
				<div>
					<h1 className="page-title">{title}</h1>
					{description ? <p className="page-description mt-1">{description}</p> : null}
				</div>
			</div>
		</header>
	);
}

export function PageShell({
	title,
	description,
	children,
	className,
}: {
	title: string;
	description?: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div className="relative flex min-h-full flex-1 flex-col">
			<div aria-hidden className="pointer-events-none absolute inset-0 grid-noise opacity-40" />
			<AppHeader title={title} description={description} />
			<div className={cn("relative flex-1 p-6", className)}>{children}</div>
		</div>
	);
}
