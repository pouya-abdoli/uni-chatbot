import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

const CourseGraphControls = ({ courses = [], selectedCourseCode, onSelectCourse }) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fa");
    if (!normalizedQuery) return [];

    return courses
      .filter((course) =>
        `${course.title} ${course.code}`.toLocaleLowerCase("fa").includes(normalizedQuery),
      )
      .slice(0, 8);
  }, [courses, query]);

  const selectedCourse = courses.find(
    (course) => String(course.code ?? course.id) === String(selectedCourseCode),
  );

  const chooseCourse = (course) => {
    onSelectCourse(String(course.code ?? course.id));
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className={`relative z-30 w-full sm:max-w-[480px] ${isOpen && query.trim() ? "z-50" : ""}`}>
      <div className="flex h-[62px] items-center gap-3 rounded-[18px] border border-[#e3e9f8] bg-white/90 px-5 shadow-[0_5px_16px_rgba(37,58,120,0.07)] transition focus-within:border-blue-300 focus-within:shadow-[0_5px_20px_rgba(37,99,235,0.12)]">
        <Search size={25} className="shrink-0 text-[#243b72]" />
        <input
          dir="rtl"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
            if (event.key === "Enter" && results[0]) chooseCourse(results[0]);
          }}
          placeholder="نام درس را جستجو کنید..."
          className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-[#182f61] outline-none placeholder:text-[#8995b2]"
          aria-label="جستجوی درس"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="rounded-lg p-1 text-[#8290ae] transition hover:bg-blue-50 hover:text-blue-700"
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
            aria-label="بستن نتایج جستجو"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-[18px] border border-[#e3e9f8] bg-white p-1.5 shadow-[0_16px_45px_rgba(20,43,89,0.16)]">
            {results.length > 0 ? (
              results.map((course) => {
                const code = String(course.code ?? course.id);
                const isSelected = code === String(selectedCourseCode);

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => chooseCourse(course)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-right transition ${
                      isSelected ? "bg-blue-50 text-blue-800" : "text-[#233a6c] hover:bg-[#f4f7ff]"
                    }`}
                  >
                    <span className="min-w-0 truncate text-sm font-bold">{course.title}</span>
                    <span className="shrink-0 text-[11px] text-[#8794b1]">{course.code}</span>
                  </button>
                );
              })
            ) : (
              <p className="px-3 py-4 text-center text-sm text-[#8794b1]">
                درسی با این مشخصات پیدا نشد.
              </p>
            )}
          </div>
        </>
      )}

      {selectedCourse && !query && (
        <span className="sr-only">درس انتخاب‌شده: {selectedCourse.title}</span>
      )}
    </div>
  );
};

export default CourseGraphControls;
