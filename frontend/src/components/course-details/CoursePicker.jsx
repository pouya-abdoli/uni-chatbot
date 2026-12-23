import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

import { toPersianDigits } from "@/lib/persian";

const normalize = (text) =>
  text
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const CoursePicker = ({
  courses = [],
  onSelect,
  large = false,
  suggestions = [],
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const matches = courses.filter((course) =>
    normalize(`${course.title} ${course.code}`).includes(normalize(query)),
  );

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const choose = (code) => {
    onSelect(code);
    close();
  };

  return (
    <div
      className={`relative w-full ${large ? "max-w-xl" : "md:w-80 lg:w-90"}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div
        className={`flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 sm:gap-3 sm:rounded-2xl sm:px-4 ${
          large ? "h-11 sm:h-13" : "h-10 sm:h-11"
        }`}
      >
        <Search className="size-5 shrink-0 text-brand sm:size-6" />

        <input
          dir="rtl"
          value={open ? query : ""}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();

            if (event.key === "Enter" && open && matches[0]) {
              choose(matches[0].code);
            }
          }}
          placeholder="نام یا کد درس را جست‌وجو کنید"
          aria-label="انتخاب درس"
          className="min-w-0 flex-1 bg-transparent text-xs font-bold text-navy outline-none sm:text-sm"
        />

        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="پاک کردن جستجو"
          >
            <X className="size-4 sm:size-[18px]" />
          </button>
        ) : (
          !large && (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "بستن فهرست درس‌ها" : "باز کردن فهرست درس‌ها"}
              className="shrink-0"
            >
              <ChevronDown
                className={`size-4 text-brand transition-transform sm:size-5 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
          )
        )}
      </div>

      {/* Search results */}
      {open && (!large || query.trim()) && (
        <ul className="absolute inset-x-0 top-[calc(100%+8px)] z-40 max-h-[220px] overflow-y-auto rounded-xl border border-blue-100 bg-white p-1 shadow-xl sm:max-h-[360px] sm:rounded-2xl sm:p-1.5">
          {matches.length > 0 ? (
            matches.map((course) => (
              <li key={course.code}>
                <button
                  type="button"
                  onClick={() => choose(course.code)}
                  className="w-full rounded-lg px-2.5 py-2 text-right text-xs font-semibold text-navy hover:bg-blue-50 focus:bg-blue-50 sm:rounded-xl sm:px-3 sm:py-3 sm:text-sm"
                >
                  {toPersianDigits(course.title)}
                </button>
              </li>
            ))
          ) : (
            <li className="px-3 py-3 text-center text-xs text-slate-400 sm:text-sm">
              درسی پیدا نشد.
            </li>
          )}
        </ul>
      )}

      {/* Suggested courses */}
      {large && suggestions.length > 0 && !query.trim() && (
        <div className="mt-4 sm:mt-7">
          <p className="mb-3 text-center text-xs font-semibold text-slate-500 sm:mb-4 sm:text-sm">
            پیشنهاد برای شروع
          </p>

          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  const selectedCourse = courses.find(
                    (course) =>
                      normalize(course.title) === normalize(suggestion),
                  );

                  if (selectedCourse) {
                    choose(selectedCourse.code);
                  }
                }}
                className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-800 transition-colors hover:border-blue-200 hover:bg-blue-100 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {toPersianDigits(suggestion)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursePicker;