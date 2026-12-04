import { Search, Lightbulb } from "lucide-react";

const PrerequisiteBanner = () => {
  return (
    <section className="mt-7 flex flex-col-reverse items-center justify-between gap-3 rounded-[22px] border border-blue-200 bg-gradient-to-l from-blue-50 via-blue-100/70 to-blue-50 px-6 py-3 md:flex-row-reverse">
      {/* Prerequisite Checking Button */}
      <button className="flex shrink-0 items-center gap-2 rounded-[14px] bg-blue-600 px-4 py-2.5 font-bold text-white shadow-md transition hover:bg-blue-700">
        <Search size={20} />
        بررسی پیش‌نیازها
      </button>

      {/* Prerequisite Reminder */}
      <div className="flex items-center gap-4">
        <Lightbulb size={48} className="shrink-0 text-blue-600" />

        <p className="text-sm font-medium leading-7 text-blue-950">
          قبل از انتخاب واحد، حتماً پیش‌نیازهای دروس را بررسی کنید.
        </p>
      </div>
    </section>
  );
};

export default PrerequisiteBanner;
