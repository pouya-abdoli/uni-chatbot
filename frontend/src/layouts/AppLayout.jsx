import { Outlet } from "react-router";
import { Menu } from "lucide-react";

import SideNav from "../components/layout/SideNav";
import {
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

import logo from "@/assets/logo-icon.png";
import textLogo from "@/assets/university-text-logo.png";

const MobileMenuButton = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-label="Open navigation menu"
      className="
        relative z-10 flex size-9 shrink-0
        items-center justify-center rounded-md
        text-gray-700 hover:bg-gray-100
      "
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
      <div
        dir="rtl"
        className="flex h-dvh w-full overflow-hidden bg-white"
      >
        <SideNav />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
          {/* Mobile Header */}
          <header
            className="
              relative flex h-16 shrink-0 items-center
              border-b border-gray-100 px-4 md:hidden
            "
          >
            <MobileMenuButton />

            {/* Centered Logos */}
            <div
              className="
                pointer-events-none absolute inset-0
                flex items-center justify-center gap-1
              "
            >
              <img
                src={logo}
                alt="Logo Icon"
                className="h-13 w-auto object-contain"
              />

              <img
                src={textLogo}
                alt="University Text Logo"
                className="
                  h-15 w-auto max-w-[55vw]
                  object-contain
                "
              />
            </div>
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