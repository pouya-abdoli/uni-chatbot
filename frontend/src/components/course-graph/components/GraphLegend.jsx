export default function GraphLegend() {
  return (
    <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 rounded-xl border border-white/10 bg-[#111827]/90 px-4 py-3 shadow-lg backdrop-blur">
      <span className="flex items-center gap-2 text-xs font-bold text-white">
        <span className="size-[11px] rounded-full bg-blue-500" />
        درس انتخاب‌شده
      </span>

      <span className="flex items-center gap-2 text-xs font-bold text-white">
        <span className="h-[3px] w-7 rounded-full bg-red-500" />
        پیش‌نیاز
      </span>

      <span className="flex items-center gap-2 text-xs font-bold text-white">
        <span className="h-[3px] w-7 rounded-full bg-emerald-500" />
        هم‌نیاز
      </span>
    </div>
  );
}
