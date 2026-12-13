import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, X } from "lucide-react";
import { IconAlertTriangle } from "@tabler/icons-react";

const PrerequisiteBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const navigate = useNavigate();

  if (!isVisible) return null;

  return (
    <section className="relative mt-4 flex flex-col-reverse items-center justify-between gap-3 rounded-[22px] border border-blue-200 bg-gradient-to-l from-blue-50 via-blue-100/70 to-blue-50 px-6 py-3 md:flex-row-reverse">
      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute -right-1.5 -top-1.5 rounded-full bg-red-100 p-1 text-red-500 transition hover:bg-red-200 hover:text-red-800"
        aria-label="بستن"
      >
        <X size={18} />
      </button>

      {/* Prerequisite Checking Button */}
      <button
        onClick={() => navigate("/prerequisites")}
        className="flex shrink-0 items-center gap-2 rounded-[14px] bg-blue-600 px-4 py-2.5 font-bold text-white shadow-md transition hover:bg-blue-700"
      >
        <Search size={20} />
        بررسی پیش‌نیازها
      </button>

      {/* Prerequisite Reminder */}
      <div className="flex items-center gap-2 px-0">
        <IconAlertTriangle
          size={30}
          className="shrink-0 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]"
        />

        <p className="text-sm font-medium leading-7 text-blue-950">
          قبل از انتخاب واحد، حتماً پیش‌نیازهای دروس را بررسی کنید.
        </p>
      </div>
    </section>
  );
};

export default PrerequisiteBanner;
