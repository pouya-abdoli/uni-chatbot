// Icons used throughout the curriculum page
import {
  CalendarDays,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  Search,
  Lightbulb,
  Layers,
  Link2,
  Cpu,
  Database,
  Atom,
  FlaskConical,
  CircuitBoard,
  Monitor,
} from "lucide-react";

// Sample course data displayed in the curriculum cards
const courses = [
  {
    title: "ساختمان‌های داده",
    units: 3,
    category: "اصلی",
    prerequisites: ["ریاضیات گسسته", "برنامه‌سازی پیشرفته"],
    corequisites: [],
    icon: Database,
    color: "blue",
  },
  {
    title: "معماری کامپیوتر",
    units: 3,
    category: "اصلی",
    prerequisites: ["مدارهای منطقی"],
    corequisites: [],
    icon: Cpu,
    color: "blue",
  },
  {
    title: "آزمایشگاه مدارهای منطقی و معماری کامپیوتر",
    units: 1,
    category: "اصلی",
    prerequisites: ["مدارهای منطقی"],
    corequisites: ["معماری کامپیوتر"],
    icon: FlaskConical,
    color: "blue",
  },
  {
    title: "فیزیک ۲",
    units: 2,
    category: "پایه",
    prerequisites: ["ریاضی عمومی ۱"],
    corequisites: [],
    icon: Atom,
    color: "green",
  },
  {
    title: "تحلیل و طراحی سیستم‌ها",
    units: 3,
    category: "تخصصی",
    prerequisites: ["برنامه‌سازی پیشرفته"],
    corequisites: [],
    icon: Monitor,
    color: "purple",
  },
  {
    title: "مدارهای الکتریکی",
    units: 3,
    category: "اصلی",
    prerequisites: ["معادلات دیفرانسیل"],
    corequisites: [],
    icon: CircuitBoard,
    color: "blue",
  },
];

// Tailwind styles associated with each course category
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
};

// Reusable card component for displaying course information
const CourseCard = ({ course }) => {
  // Get the course icon and corresponding color styles
  const Icon = course.icon;
  const styles = colorStyles[course.color];

  return (
    <div
      dir="rtl"
      className="rounded-[22px] border border-blue-100 bg-white/80 p-5 shadow-[0_5px_12px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Course Header */}
      <div className="flex items-center justify-between gap-4">
        {/* Course Icon, Category and Title */}
        <div className="flex min-w-0 items-center gap-4">
          <div className={`shrink-0 rounded-[18px] p-3 ${styles.icon}`}>
            <Icon size={38} strokeWidth={1.8} />
          </div>

          <div className="flex min-w-0 flex-col items-start">
            {/* Course Category */}
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${styles.badge}`}
            >
              {course.category}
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
          <span>{course.units} واحد</span>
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

// Main curriculum chart page component
const CurriculumChart = () => {
  return (
    <div
      dir="rtl"
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[#f7f9ff] text-blue-950"
    >
      {/* Main Page Content */}
      <main className="mx-auto w-full max-w-[1500px] flex-1 px-6 py-6 lg:px-10">
        {/* Page Title, Description and Semester Selectors */}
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

            {/* Current Semester */}
            <div className="flex h-11 items-center gap-3 rounded-full border border-blue-200 bg-white px-5 shadow-sm">
              <CalendarDays size={21} className="text-blue-600" />
              <span className="font-extrabold">ترم سوم</span>
              <ChevronDown size={18} />
            </div>
          </div>
        </section>

        {/* Prerequisite Information Banner */}
        <section className="mt-7 flex flex-col-reverse items-center justify-between gap-3 rounded-[22px] border border-blue-200 bg-gradient-to-l from-blue-50 via-blue-100/70 to-blue-50 px-6 py-3 md:flex-row-reverse">
          {/* Button for Checking Course Prerequisites */}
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

        {/* Responsive Grid of Course Cards */}
        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </section>
      </main>
    </div>
  );
};

export default CurriculumChart;
