export default function GraphLegend() {
  return (
    <div
      dir="rtl"
      className="
        pointer-events-none absolute
        bottom-2 left-2 right-2 z-10
        flex flex-wrap items-center justify-center
        gap-x-3 gap-y-1.5
        rounded-lg border border-white/10
        bg-[#111827]/90 px-2 py-2
        shadow-lg backdrop-blur
        sm:bottom-4 sm:left-4 sm:right-4
        sm:gap-x-7 sm:gap-y-2 sm:rounded-xl
        sm:px-4 sm:py-3
      "
    >
      <span className="flex items-center gap-1 text-[10px] font-bold text-white sm:gap-2 sm:text-xs">
        <span className="size-2 rounded-full bg-blue-500 sm:size-[11px]" />
        درس انتخاب‌شده
      </span>

      <span className="flex items-center gap-1 text-[10px] font-bold text-white sm:gap-2 sm:text-xs">
        <span className="h-[3px] w-4 rounded-full bg-red-500 sm:w-7" />
        پیش‌نیاز
      </span>

      <span className="flex items-center gap-1 text-[10px] font-bold text-white sm:gap-2 sm:text-xs">
        <span className="h-[3px] w-4 rounded-full bg-emerald-500 sm:w-7" />
        هم‌نیاز
      </span>
    </div>
  );
}