import { useMemo, useState } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { toPersianDigits } from "@/lib/persian";

export default function CourseGraphControls({
  courses = [],
  selectedCourseCode,
  onSelectCourse,
}) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("fa");

    return courses.filter((course) =>
      `${course.title} ${course.code}`
        .toLocaleLowerCase("fa")
        .includes(q),
    );
  }, [courses, query]);

  const chooseCourse = (course) => {
    onSelectCourse(String(course.code ?? course.id));
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className="relative z-30 w-full lg:w-[320px] lg:shrink-0">
      <div className="flex h-10 items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 sm:h-11 sm:gap-3 sm:rounded-2xl sm:px-4">
        <Search className="size-5 shrink-0 text-brand sm:size-[22px]" />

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
            if (e.key === "Enter" && results[0]) {
              chooseCourse(results[0]);
            }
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
            className="shrink-0 text-brand"
          >
            <X size={17} />
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="نمایش فهرست درس‌ها"
          className="shrink-0 text-brand"
        >
          <ChevronDown
            size={19}
            className={`transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-10 cursor-default"
            aria-label="بستن نتایج"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 max-h-[220px] overflow-y-auto rounded-xl border border-blue-100 bg-white p-1.5 shadow-xl sm:max-h-[320px] sm:rounded-2xl">
            {results.length ? (
              results.map((course) => {
                const code = String(course.code ?? course.id);

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => chooseCourse(course)}
                    className={`flex w-full items-center rounded-xl px-3 py-2.5 text-right text-sm ${
                      code === String(selectedCourseCode)
                        ? "bg-blue-50 text-blue-800"
                        : "text-navy hover:bg-blue-50"
                    }`}
                  >
                    <span className="truncate font-bold">
                      {toPersianDigits(course.title)}
                    </span>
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