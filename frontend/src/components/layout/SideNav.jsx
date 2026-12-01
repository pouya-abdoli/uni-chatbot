import { useState } from "react";

import { Home, Info, BookOpen, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import sketch from "@/assets/gate-sketch.png";

const items = [
  { title: "خانه", icon: Home },
  { title: "درباره سامانه", icon: Info },
  { title: "راهنما", icon: BookOpen },
  { title: "تنظیمات", icon: Settings },
];

const SideNav = () => {
  const [activeItem, setActiveItem] = useState("خانه");

  return (
    <Sidebar side="right" dir="rtl" collapsible="icon" className="border-none">
      <div
        className="
          relative flex h-full flex-col overflow-hidden
          bg-[linear-gradient(160deg,#174A91_0%,#0B2D63_32%,#061A3D_68%,#020B20_100%)]
        "
      >
        {/* Top blue glow */}
        <div
          className="
            pointer-events-none absolute -top-28 -right-20
            h-80 w-80 rounded-full
            bg-blue-400/20 blur-[110px]
          "
        />

        {/* Middle subtle glow */}
        <div
          className="
            pointer-events-none absolute top-[45%] -left-24
            h-72 w-72 rounded-full
            bg-indigo-500/10 blur-[100px]
          "
        />

        {/* Bottom blue glow */}
        <div
          className="
            pointer-events-none absolute -bottom-24 right-0
            h-72 w-72 rounded-full
            bg-blue-700/15 blur-[100px]
          "
        />

        {/* Navigation */}
        <SidebarContent className="relative bg-transparent pt-12">
          <SidebarGroup className="p-2">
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
                        h-12 rounded-full px-4 gap-3
                        text-[15px] font-semibold text-white
                        transition-all duration-200

                        [&>svg]:translate-x-1

                        hover:bg-[#0755CE]
                        hover:text-white

                        data-[active=true]:bg-[#1261D9]
                        data-[active=true]:text-white

                        [&>svg]:size-5.75!
                      [&>svg]:text-white!
                        [&>svg]:opacity-100!
                        [&>svg]:stroke-2!                      "
                    >
                      <Icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* University illustration */}
        <SidebarFooter
          className="
            relative mt-auto border-none pb-15
            group-data-[collapsible=icon]:hidden
          "
        >
          <img
            src={sketch}
            alt="University entrance"
            className="
                mx-auto
                w-[80%]
                object-contain
                opacity-50
                transition-opacity duration-300
                hover:opacity-90
            "
          />
        </SidebarFooter>
      </div>
    </Sidebar>
  );
};

export default SideNav;
