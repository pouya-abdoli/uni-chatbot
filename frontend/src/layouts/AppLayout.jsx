import { Outlet } from "react-router";

import SideNav from "../components/layout/SideNav";
import { SidebarProvider } from "@/components/ui/sidebar";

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

        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
