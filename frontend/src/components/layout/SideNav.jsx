import { useNavigate, useLocation } from "react-router";

import {
  Home,
  Info,
  BookOpen,
  Settings,
  CalendarDays,
  GitFork,
  Users,
  BookOpenText,
  Menu,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

import sketch from "@/assets/gate-sketch.webp";

const items = [
  {
    title: "خانه",
    icon: Home,
    path: "/",
    match: ["/"],
  },
  {
    title: "چارت تحصیلی",
    icon: CalendarDays,
    path: "/curriculum-chart",
    match: ["/curriculum-chart"],
  },
  {
    title: "بررسی پیش‌نیاز و هم‌نیاز",
    icon: GitFork,
    path: "/prerequisites",
  },
  {
    title: "اطلاعات اساتید",
    icon: Users,
    path: "/professors",
  },
  {
    title: "جزئیات درس",
    icon: BookOpenText,
    path: "/course-details",
    match: ["/course-details"],
  },
  {
    title: "درباره سامانه",
    icon: Info,
    path: "/about",
  },
  {
    title: "راهنما",
    icon: BookOpen,
    path: "/help",
  },
  {
    title: "تنظیمات",
    icon: Settings,
    path: "/settings",
  },
];

const SideNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { toggleSidebar, isMobile, setOpenMobile } = useSidebar();

  // Check active navigation item
  const isItemActive = (item) =>
    (item.match || [item.path]).some(
      (path) =>
        location.pathname === path ||
        (path !== "/" && location.pathname.startsWith(`${path}/`)),
    );

  // Navigate and close mobile sidebar
  const handleNavigate = (path) => {
    navigate(path);

    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar
      side="right"
      dir="rtl"
      collapsible="icon"
      className="border-none **:data-[sidebar=sidebar]:bg-white"
    >
      {/* Sidebar Panel */}
      <div
        className="
          relative flex h-full flex-col overflow-hidden
          rounded-l-4xl
          bg-[linear-gradient(160deg,#174A91_0%,#0B2D63_32%,#061A3D_68%,#020B20_100%)]
        "
      >
        {/* Top Blue Glow */}
        <div
          className="
            pointer-events-none absolute -top-28 -right-20
            h-80 w-80 rounded-full bg-blue-400/20
            blur-[110px]
          "
        />

        {/* Middle Subtle Glow */}
        <div
          className="
            pointer-events-none absolute top-[45%] -left-24
            h-72 w-72 rounded-full bg-indigo-500/10
            blur-[100px]
          "
        />

        {/* Bottom Blue Glow */}
        <div
          className="
            pointer-events-none absolute -bottom-24 right-0
            h-72 w-72 rounded-full bg-blue-700/15
            blur-[100px]
          "
        />

        {/* Navigation */}
        <SidebarContent className="relative z-10 bg-transparent pt-2 pr-">
          <SidebarGroup className="p-2">
            {/* Sidebar Trigger */}
            <div className="pb-3 md:pb-8">
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Toggle sidebar"
                className="
                  flex size-8 min-w-8
                  items-center justify-center
                  rounded-md bg-transparent text-white
                  shadow-none transition-colors
                  hover:bg-white/10
                "
              >
                <Menu className="size-[23px] stroke-2" />
              </button>
            </div>

            {/* Navigation Items */}
            <SidebarMenu className="gap-1.5">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = isItemActive(item);

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      onClick={() => handleNavigate(item.path)}
                      isActive={isActive}
                      tooltip={item.title}
                      className="
                        h-10 gap-3 rounded-full px-2
                        text-[15px] font-semibold text-white
                        transition-colors
                        hover:bg-[#0755CE]

                        data-[active=true]:bg-[#0755CE]
                        data-[active=true]:text-white

                        group-data-[collapsible=icon]:size-10!
                        group-data-[collapsible=icon]:justify-center!

                        [&>svg]:size-6!
                        [&>svg]:shrink-0
                        [&>svg]:text-white
                        [&>svg]:stroke-2
                      "
                    >
                      <Icon />

                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* University Illustration */}
        <SidebarFooter className="pb-15 group-data-[collapsible=icon]:hidden">
          <img
            src={sketch}
            alt="University entrance"
            className="
              mx-auto w-[80%] object-contain
              opacity-50 transition-opacity duration-300
              hover:opacity-90
            "
          />
        </SidebarFooter>
      </div>
    </Sidebar>
  );
};

export default SideNav;
