// TODO: shrink fonts and icons when the grid becomes 3 columns on large screens

import { useNavigate } from "react-router";
import { ChevronLeft, Layers, Link2, BookOpen } from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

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
  const navigate = useNavigate();

  // Get the course-specific icon, or use BookOpen as fallback
  const Icon = courseIcons[course.code] || BookOpen;

  // Get the corresponding course type styles
  const color = typeColors[course.type] || "blue";
  const styles = colorStyles[color];

  const handleCourseDetails = () => {
    navigate(`/course-details/${course.code}`);
  };

  return (
    <div
      dir="rtl"
      className="rounded-[22px] border border-blue-100 bg-white/80 px-5 py-4 shadow-[0_5px_12px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Course Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          {/* Course Icon */}
          <div className={`shrink-0 rounded-[18px] p-3 ${styles.icon}`}>
            <Icon size={33} strokeWidth={1.8} />
          </div>

          {/* Course Type and Title */}
          <div className="flex min-w-0 flex-col items-start">
            <span
              className={`rounded-full px-2 py-1 text-sm font-bold ${styles.badge}`}
            >
              {course.type}
            </span>

            <h3 className="mt-2 text-[17px] font-extrabold leading-7 text-blue-950">
              {toPersianDigits(course.title)}
            </h3>
          </div>
        </div>

        {/* Course Credits */}
        <div className="flex shrink-0 items-center gap-2 font-bold text-blue-950">
          <Layers size={20} className="text-blue-600" />
          <span>{toPersianDigits(course.credits)} واحد</span>
        </div>
      </div>

      {/* Course Requirements */}
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-2 text-sm text-blue-950">
          {course.prerequisites?.length > 0 && (
            <div className="flex items-start gap-2">
              <Link2
                size={17}
                className="mt-0.5 shrink-0 rotate-[-35deg] text-blue-600"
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
        <button
          type="button"
          onClick={handleCourseDetails}
          className="flex shrink-0 items-center gap-1 text-sm font-bold text-blue-600 transition hover:text-blue-800"
        >
          جزئیات درس
          <ChevronLeft size={18} />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
