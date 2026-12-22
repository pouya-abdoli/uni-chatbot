import { Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

import logo from "@/assets/logo-icon.png";
import textLogo from "@/assets/university-text-logo.png";
import universityAssistant from "@/assets/university-assistant.png";

import { Thread } from "../components/thread.aui";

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

const Home = () => {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* Mobile Header */}
      <header
        className="
          relative flex h-16 shrink-0 items-center
          border-b border-gray-100 px-4 md:hidden
        "
      >
        <MobileMenuButton />

        {/* Centered Mobile Logos */}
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
            className="h-15 w-auto max-w-[55vw] object-contain"
          />
        </div>
      </header>

      {/* Desktop Logos */}
      <div className="relative hidden shrink-0 items-center justify-center md:flex">
        <header className="-mb-2 flex items-center justify-center">
          <img src={logo} alt="Logo Icon" className="h-22 w-auto" />

          <img
            src={textLogo}
            alt="University Text Logo"
            className="h-32 w-auto object-contain p-3 translate-y-2"
          />
        </header>
      </div>

      {/* University Assistant */}
      <div className="flex shrink-0 items-center justify-center">
        <img
          src={universityAssistant}
          alt="University Assistant"
          className="h-40 w-auto object-contain md:h-64"
        />
      </div>

      {/* Chat */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <Thread />
      </div>
    </div>
  );
};

export default Home;
