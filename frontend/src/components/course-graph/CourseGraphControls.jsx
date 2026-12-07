import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

export default function CourseGraphControls({
  courses = [],
  selectedCourseCode,
  onSelectCourse,
}) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("fa");
    if (!q) return [];
    return courses
      .filter((course) =>
        `${course.title} ${course.code}`.toLocaleLowerCase("fa").includes(q),
      )
      .slice(0, 8);
  }, [courses, query]);
  const chooseCourse = (course) => {
    onSelectCourse(String(course.code ?? course.id));
    setQuery("");
    setIsOpen(false);
  };
  return (
    <div className="relative z-30 w-full sm:w-[350px] sm:flex-none">
      <div className="flex h-11 items-center gap-3 rounded-2xl border border-[#e3e9f8] bg-white/90 px-4 shadow-sm focus-within:border-blue-300">
        <Search size={22} className="shrink-0 text-[#243b72]" />
        <input
          dir="rtl"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsOpen(false);
            if (e.key === "Enter" && results[0]) chooseCourse(results[0]);
          }}
          placeholder="نام درس را جستجو کنید..."
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          aria-label="جستجوی درس"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="پاک کردن جستجو"
          >
            <X size={17} />
          </button>
        )}
      </div>
      {isOpen && query.trim() && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-10 cursor-default"
            aria-label="بستن نتایج"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-xl border bg-white p-1.5 shadow-xl">
            {results.length ? (
              results.map((course) => {
                const code = String(course.code ?? course.id);
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => chooseCourse(course)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-right text-sm ${code === String(selectedCourseCode) ? "bg-blue-50 text-blue-800" : "hover:bg-slate-50"}`}
                  >
                    <span className="truncate font-bold">{course.title}</span>
                  </button>
                );
              })
            ) : (
              <p className="px-3 py-4 text-center text-sm text-slate-400">
                درسی با این مشخصات پیدا نشد.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
