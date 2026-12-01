import { useState } from "react";

import {
  Home,
  Info,
  BookOpen,
  Settings,
  Zap,
  CalendarDays,
  GitFork,
  Users,
  BookOpenText,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import sketch from "@/assets/gate-sketch.png";

const items = [
  { title: "خانه", icon: Home },
  { title: "درس‌های ترم جاری", icon: CalendarDays },
  { title: "بررسی پیش‌نیاز و هم‌نیاز", icon: GitFork },
  { title: "اطلاعات اساتید", icon: Users },
  { title: "جزئیات درس", icon: BookOpenText },
  { title: "درباره سامانه", icon: Info },
  { title: "راهنما", icon: BookOpen },
  { title: "تنظیمات", icon: Settings },
];


const SideNav = () => {
  const [activeItem, setActiveItem] = useState("خانه");

  return (
    <Sidebar
      side="right"
      dir="rtl"
      collapsible="icon"
      className="border-none **:data-[sidebar=sidebar]:bg-white"
    >
      <div
        className="
          relative flex h-full flex-col overflow-hidden rounded-l-4xl
          bg-[linear-gradient(160deg,#174A91_0%,#0B2D63_32%,#061A3D_68%,#020B20_100%)]
        "
      >
        {/* Top Blue Glow */}
        <div
          className="
            pointer-events-none absolute -top-28 -right-20
            h-80 w-80 rounded-full
            bg-blue-400/20 blur-[110px]
          "
        />

        {/* Middle Subtle Glow */}
        <div
          className="
            pointer-events-none absolute top-[45%] -left-24
            h-72 w-72 rounded-full
            bg-indigo-500/10 blur-[100px]
          "
        />

        {/* Bottom Blue Glow */}
        <div
          className="
            pointer-events-none absolute -bottom-24 right-0
            h-72 w-72 rounded-full
            bg-blue-700/15 blur-[100px]
          "
        />

        {/* Navigation */}
        <SidebarContent className="relative z-10 bg-transparent pt-4">
          <SidebarGroup className="p-2">
            {/* Sidebar Toggle */}
            <div className="flex w-full justify-start pb-8">
              <SidebarTrigger
                className="
                  size-8! min-w-8! shrink-0!
                  ml-0! mr-1!
                  bg-transparent
                  text-white
                  shadow-none
                  hover:bg-transparent
                  active:bg-transparent
                  hover:text-white
                  focus-visible:ring-0
                  [&>svg]:size-[23px]!
                  [&>svg]:stroke-2!
                "
              />
            </div>

            {/* Navigation Items */}
            <SidebarMenu className="gap-1.5">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem === item.title;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      onClick={() => setActiveItem(item.title)}
                      isActive={isActive}
                      tooltip={item.title}
                      className="
                        h-10 items-center rounded-full px-4 gap-3 text-[15px] font-semibold text-white transition-colors duration-200

                        hover:bg-[#0755CE]
                        hover:text-white

                        data-[active=true]:bg-[#1261D9]
                        data-[active=true]:text-white

                        group-data-[collapsible=icon]:size-10!
                        group-data-[collapsible=icon]:p-0!
                        group-data-[collapsible=icon]:justify-center!

                        [&>svg]:size-6!
                        [&>svg]:shrink-0
                        [&>svg]:text-white
                        [&>svg]:opacity-100
                        [&>svg]:stroke-2
                      "
                    >
                      <Icon />
                      <span className="leading-none group-data-[collapsible=icon]:hidden">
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
        <SidebarFooter
          className="
            relative z-10 mt-auto border-none pb-15 group-data-[collapsible=icon]:hidden"
        >
          <img
            src={sketch}
            alt="University entrance"
            className="mx-auto w-[80%] object-contain opacity-50 transition-opacity duration-300 hover:opacity-90"
          />
        </SidebarFooter>
      </div>
    </Sidebar>
  );
};

export default SideNav;
