import { useState, useEffect } from "react";
import { fetchCourses } from "@/services/api";

import {
  CalendarDays,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  Search,
  Lightbulb,
  Layers,
  Link2,
  BookOpen,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Tailwind styles associated with each course type
const colorStyles = {
  blue: {
    icon: "bg-blue-100 text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  green: {
    icon: "bg-emerald-100 text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  purple: {
    icon: "bg-purple-100 text-purple-700",
    badge: "bg-purple-100 text-purple-700",
  },
  amber: {
    icon: "bg-amber-100 text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },
};

// Assign colors based on course type
const typeColors = {
  اصلی: "blue",
  پایه: "green",
  تخصصی: "purple",
  اختیاری: "amber",
};

// Reusable card component for displaying course information
const CourseCard = ({ course }) => {
  // Use a default icon for all courses for now
  const Icon = BookOpen;

  // Get the corresponding course type styles
  const color = typeColors[course.type] || "blue";
  const styles = colorStyles[color];

  return (
    <div
      dir="rtl"
      className="rounded-[22px] border border-blue-100 bg-white/80 p-5 shadow-[0_5px_12px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Course Header */}
      <div className="flex items-center justify-between gap-4">
        {/* Course Icon, Type and Title */}
        <div className="flex min-w-0 items-center gap-4">
          <div className={`shrink-0 rounded-[18px] p-3 ${styles.icon}`}>
            <Icon size={38} strokeWidth={1.8} />
          </div>

          <div className="flex min-w-0 flex-col items-start">
            {/* Course Type */}
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${styles.badge}`}
            >
              {course.type}
            </span>

            {/* Course Name */}
            <h3 className="mt-2 text-lg font-extrabold leading-7 text-blue-950">
              {course.title}
            </h3>
          </div>
        </div>

        {/* Course Credit Units */}
        <div className="flex shrink-0 items-center gap-2 font-bold text-blue-950">
          <Layers size={24} className="text-blue-600" />
          <span>{course.credits} واحد</span>
        </div>
      </div>

      {/* Course Details */}
      <div className="mt-5 flex items-end justify-between gap-3">
        {/* Prerequisite and Corequisite Information */}
        <div className="flex min-w-0 flex-col gap-2 text-sm text-blue-950">
          {course.prerequisites?.length > 0 && (
            <div className="flex items-start gap-2">
              <Link2
                size={17}
                className="mt-0.5 shrink-0 text-blue-600 rotate-[-35deg]"
              />

              <span>
                <span className="font-bold text-blue-700">پیش‌نیاز: </span>
                {course.prerequisites.join("، ")}
              </span>
            </div>
          )}

          {course.corequisites?.length > 0 && (
            <div className="flex items-start gap-2">
              <Link2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />

              <span>
                <span className="font-bold text-emerald-700">هم‌نیاز: </span>
                {course.corequisites.join("، ")}
              </span>
            </div>
          )}
        </div>

        {/* Course Details Button */}
        <button className="flex shrink-0 items-center gap-1 text-sm font-bold text-blue-600 transition hover:text-blue-800">
          جزئیات درس
          <ChevronLeft size={18} />
        </button>
      </div>
    </div>
  );
};

// Convert English numbers to Persian numbers
const toPersianDigits = (number) =>
  String(number).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

// Main curriculum chart page component
const CurriculumChart = () => {
  // Store courses retrieved from the backend
  const [courses, setCourses] = useState([]);

  // Store the selected semester
  const [semester, setSemester] = useState(3);

  // Handle loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch courses whenever the selected semester changes
  useEffect(() => {
    const controller = new AbortController();

    const loadCourses = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCourses(semester, controller.signal);
        setCourses(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadCourses();

    // Cancel the request when the semester changes or component unmounts
    return () => controller.abort();
  }, [semester]);

  return (
    <div
      dir="rtl"
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[#f7f9ff] text-blue-950"
    >
      {/* Main Page Content */}
      <main className="mx-auto w-full max-w-[1500px] flex-1 px-6 py-6 lg:px-10">
        {/* Page Title and Selectors */}
        <section className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          {/* Page Heading */}
          <div>
            <div className="flex items-center gap-4">
              <CalendarDays size={46} className="text-blue-600" />
              <h1 className="text-3xl font-black text-blue-950">چارت تحصیلی</h1>
            </div>

            <p className="mt-3 pr-14 text-base text-blue-900">
              نمای کلی درس‌ها و واحدهای این نیمسال
            </p>
          </div>

          {/* Entry Year and Semester Selectors */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Student Entry Year */}
            <div className="flex h-11 items-center gap-3 rounded-full border border-blue-200 bg-white px-5 shadow-sm">
              <GraduationCap size={21} className="text-blue-600" />
              <span className="font-bold">ورودی</span>
              <span className="font-extrabold">۱۴۰۲</span>
              <ChevronDown size={18} />
            </div>

            {/* Semester Selector */}
            <div className="flex h-11 items-center gap-2 rounded-full border border-blue-200 bg-white px-4 shadow-sm">
              <CalendarDays size={21} className="text-blue-600" />

              <span className="font-bold text-blue-950">ترم</span>

              <Select
                dir="rtl"
                value={String(semester)}
                onValueChange={(value) => setSemester(Number(value))}
              >
                <SelectTrigger className="h-9 w-[65px] border-0 bg-transparent px-1 text-[18px] font-extrabold text-blue-950 shadow-none focus:ring-0 focus:ring-offset-0">
                  <SelectValue>{toPersianDigits(semester)}</SelectValue>
                </SelectTrigger>

                <SelectContent
                  dir="rtl"
                  position="popper"
                  side="bottom"
                  sideOffset={6}
                  align="end"
                  avoidCollisions={false}
                  className="max-h-[260px] min-w-[120px] rounded-xl border-blue-100 p-1 shadow-lg"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <SelectItem
                      key={s}
                      value={String(s)}
                      className="h-7 cursor-pointer px-3 py-0 text-sm font-semibold"
                    >
                      ترم {toPersianDigits(s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Prerequisite Information Banner */}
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

        {/* Course Cards */}
        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {loading && (
            <p className="col-span-full py-10 text-center text-blue-600">
              در حال دریافت اطلاعات...
            </p>
          )}

          {error && (
            <p className="col-span-full py-10 text-center text-red-600">
              خطا در دریافت اطلاعات: {error}
            </p>
          )}

          {!loading && !error && courses.length === 0 && (
            <p className="col-span-full py-10 text-center text-blue-900">
              درسی برای این ترم یافت نشد.
            </p>
          )}

          {!loading &&
            !error &&
            courses.map((course) => (
              <CourseCard key={course.code} course={course} />
            ))}
        </section>
      </main>
    </div>
  );
};

export default CurriculumChart;
