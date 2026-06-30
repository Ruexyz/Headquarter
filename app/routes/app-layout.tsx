import { Outlet } from "react-router";

import { AppSidebar } from "~/components/layout/app-shell";
import { SidebarInset, SidebarProvider } from "~/components/ui/sidebar";

export default function AppLayout() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset className="min-h-dvh bg-background">
				<Outlet />
			</SidebarInset>
		</SidebarProvider>
	);
}
