import logo from "@/assets/logo-icon.png";
import textLogo from "@/assets/university-text-logo.png";

import { Thread } from "../components/thread.aui";

const Home = () => {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="relative flex shrink-0 items-center justify-center">
        <header className="flex items-center justify-center -mb-2">
          {/* Icon logo */}
          <img src={logo} alt="Logo Icon" className="h-22 w-auto" />

          {/* Text logo */}
          <img
            src={textLogo}
            alt="University Text Logo"
            className="h-32 w-auto object-contain p-3 translate-y-2"
          />
        </header>
      </div>

      <main className="min-h-0 flex-1 overflow-hidden">
        <Thread />
      </main>
    </div>
  );
};

export default Home;
