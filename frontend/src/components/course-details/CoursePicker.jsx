import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

import { toPersianDigits } from "@/lib/persian";

// Normalize Persian digits to ASCII, convert ZWNJ to space,
// collapse whitespace, and trim so queries match regardless of how they're typed.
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
      className={`relative w-full ${large ? "max-w-xl" : "md:w-90"}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div
        className={`flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-4 ${
          large ? "h-13 px-6" : "h-11"
        }`}
      >
        <Search className="shrink-0 text-brand text-[#243b72]" size={25} />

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
          className={`min-w-0 flex-1 bg-transparent font-bold text-navy outline-none ${
            large ? "text-base md:text-base" : "text-sm"
          }`}
        />

        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="پاک کردن جستجو"
          >
            <X size={18} />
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
                className={`size-5 text-brand transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
          )
        )}
      </div>

      {/* Search results */}
      {open && (!large || query.trim()) && (
        <ul
          className={`absolute inset-x-0 top-[calc(100%+8px)] z-40 overflow-y-auto rounded-2xl border border-blue-100 bg-white p-1.5 shadow-xl ${
            large ? "max-h-[240px]" : "max-h-[360px]"
          }`}
        >
          {matches.length > 0 ? (
            matches.map((course) => (
              <li key={course.code}>
                <button
                  type="button"
                  onClick={() => choose(course.code)}
                  className="w-full rounded-xl px-3 py-3 text-right text-sm font-semibold text-navy hover:bg-blue-50 focus:bg-blue-50"
                >
                  {toPersianDigits(course.title)}
                </button>
              </li>
            ))
          ) : (
            <li className="px-3 py-3 text-center text-sm text-slate-400">
              درسی پیدا نشد.
            </li>
          )}
        </ul>
      )}

      {/* Suggested courses */}
      {large && suggestions.length > 0 && !query.trim() && (
        <div className="mt-7">
          <p className="mb-4 text-center text-sm font-semibold text-slate-500">
            پیشنهاد برای شروع
          </p>

          <div className="flex flex-wrap justify-center gap-2.5">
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
                className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-800 transition-colors hover:border-blue-200 hover:bg-blue-100"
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
