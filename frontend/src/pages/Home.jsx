import logo from "@/assets/logo-icon.webp";
import textLogo from "@/assets/university-text-logo.webp";
import universityAssistant from "@/assets/university-assistant.webp";

import { Thread } from "../components/thread.aui";

const Home = () => {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* Desktop Logos */}
      <div className="relative hidden shrink-0 items-center justify-center md:flex">
        <header className="-mb-2 flex items-center justify-center">
          <img src={logo} alt="Logo Icon" className="h-22 w-auto" />

          <img
            src={textLogo}
            alt="University Text Logo"
            className="h-32 w-auto translate-y-2 object-contain p-3"
          />
        </header>
      </div>

      {/* Chat */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <Thread
          welcomeIllustration={
            <div className="flex shrink-0 items-center justify-center">
              <img
                src={universityAssistant}
                alt="University Assistant"
                className="h-40 w-auto object-contain md:h-64"
              />
            </div>
          }
        />
      </div>
    </div>
  );
};

export default Home;
