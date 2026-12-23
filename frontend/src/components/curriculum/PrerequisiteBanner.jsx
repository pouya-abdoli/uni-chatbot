import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, X } from "lucide-react";
import { IconAlertTriangle } from "@tabler/icons-react";

// Remember whether the banner was closed during this session
let bannerClosed = false;

const PrerequisiteBanner = () => {
  const [isVisible, setIsVisible] = useState(!bannerClosed);
  const navigate = useNavigate();

  const handleClose = () => {
    bannerClosed = true;
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <section className="relative mt-3 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-gradient-to-l from-blue-50 via-blue-100/70 to-blue-50 px-3 py-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-[22px] sm:px-5 sm:py-3 lg:px-6">
      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute -right-1 -top-1 rounded-full bg-red-100 p-1 text-red-500 transition hover:bg-red-200 hover:text-red-800 sm:-right-1.5 sm:-top-1.5"
        aria-label="بستن"
      >
        <X size={16} />
      </button>

      {/* Reminder */}
      <div className="flex items-center gap-2 pr-1 sm:gap-3">
        <IconAlertTriangle
          size={25}
          className="shrink-0 text-amber-400 sm:h-[30px] sm:w-[30px]"
        />

        <p className="text-xs font-medium leading-6 text-blue-950 sm:text-sm sm:leading-7">
          قبل از انتخاب واحد، حتماً پیش‌نیازهای دروس را بررسی کنید.
        </p>
      </div>

      {/* Prerequisites Button */}
      <button
        onClick={() => navigate("/prerequisites")}
        className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-blue-700 sm:w-auto sm:rounded-[14px]"
      >
        <Search size={18} />
        بررسی پیش‌نیازها
      </button>
    </section>
  );
};

export default PrerequisiteBanner;
