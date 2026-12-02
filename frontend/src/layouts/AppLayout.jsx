import { Outlet } from "react-router";

import SideNav from "../components/layout/SideNav";

import { SidebarProvider } from "@/components/ui/sidebar";

const AppLayout = () => {
  return (
    <SidebarProvider
      defaultOpen={true}
      style={{
        "--sidebar-width": "16rem",
        "--sidebar-width-icon": "3.5rem",
      }}
      className="bg-white"
    >
      <div dir="rtl" className="flex h-dvh w-full overflow-hidden bg-white">
        <SideNav />

        <div className="min-w-0 flex-1 overflow-hidden bg-white">
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
