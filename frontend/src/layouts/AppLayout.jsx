import { Outlet } from "react-router";

import SideNav from "../components/layout/SideNav";

import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";

import { Menu } from "lucide-react";

const MobileMenuButton = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-label="Open navigation menu"
      className="flex size-9 items-center justify-center rounded-md text-gray-700 hover:bg-gray-100"
    >
      <Menu className="size-6" />
    </button>
  );
};

const AppLayout = () => {
  return (
    <SidebarProvider
      defaultOpen={
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 1024px)").matches
      }
      style={{
        "--sidebar-width": "16rem",
        "--sidebar-width-icon": "3.5rem",
      }}
      className="bg-white"
    >
      <div dir="rtl" className="flex h-dvh w-full overflow-hidden bg-white">
        <SideNav />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
          {/* Mobile Header */}
          <header className="flex h-14 shrink-0 items-center border-b border-gray-100 px-4 md:hidden">
            <MobileMenuButton />
          </header>

          {/* Page Content */}
          <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
