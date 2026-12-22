import { useNavigate } from "react-router";
import { ChevronLeft, Layers, Link2, BookOpen } from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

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

const typeColors = {
  اصلی: "blue",
  پایه: "green",
  تخصصی: "purple",
  اختیاری: "amber",
};

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const Icon = courseIcons[course.code] || BookOpen;

  const color = typeColors[course.type] || "blue";
  const styles = colorStyles[color];

  const handleCourseDetails = () => {
    navigate(`/course-details/${course.code}`);
  };

  return (
    <div
      dir="rtl"
      className="rounded-2xl border border-blue-100 bg-white/80 px-3 py-3 shadow-[0_5px_12px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[22px] sm:px-4 sm:py-4 lg:px-5"
    >
      {/* Course Header */}
      <div className="flex items-center justify-between gap-2 sm:gap-4">

        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3 lg:gap-4">

          {/* Course Icon */}
          <div className={`shrink-0 rounded-xl p-2 sm:rounded-2xl sm:p-2.5 lg:p-3 ${styles.icon}`}>
            <Icon
              size={23}
              strokeWidth={1.8}
              className="sm:h-7 sm:w-7 lg:h-[33px] lg:w-[33px]"
            />
          </div>

          {/* Course Type and Title */}
          <div className="flex min-w-0 flex-col items-start">

            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold sm:py-1 sm:text-xs lg:text-sm ${styles.badge}`}>
              {course.type}
            </span>

            <h3 className="mt-1.5 text-sm font-extrabold leading-6 text-blue-950 sm:mt-2 sm:text-base sm:leading-7 lg:text-[17px]">
              {toPersianDigits(course.title)}
            </h3>

          </div>
        </div>

        {/* Course Credits */}
        <div className="flex shrink-0 items-center gap-1 text-xs font-bold text-blue-950 sm:gap-2 sm:text-sm">

          <Layers
            size={16}
            className="text-blue-600 sm:h-5 sm:w-5"
          />

          <span>{toPersianDigits(course.credits)} واحد</span>

        </div>
      </div>

      {/* Course Requirements */}
      <div className="mt-3 flex items-end justify-between gap-2 sm:mt-4 sm:gap-3">

        <div className="flex min-w-0 flex-col gap-2 text-xs text-blue-950 sm:text-sm">

          {course.prerequisites?.length > 0 && (
            <div className="flex items-start gap-1.5 sm:gap-2">

              <Link2
                size={15}
                className="mt-0.5 shrink-0 rotate-[-35deg] text-blue-600 sm:h-[17px] sm:w-[17px]"
              />

              <span className="leading-6">
                <span className="font-bold text-blue-700">
                  پیش‌نیاز:{" "}
                </span>

                {course.prerequisites.join("، ")}
              </span>

            </div>
          )}

          {course.corequisites?.length > 0 && (
            <div className="flex items-start gap-1.5 sm:gap-2">

              <Link2
                size={15}
                className="mt-0.5 shrink-0 text-emerald-600 sm:h-[17px] sm:w-[17px]"
              />

              <span className="leading-6">
                <span className="font-bold text-emerald-700">
                  هم‌نیاز:{" "}
                </span>

                {course.corequisites.join("، ")}
              </span>

            </div>
          )}

        </div>

        {/* Course Details Button */}
        <button
          type="button"
          onClick={handleCourseDetails}
          className="flex shrink-0 items-center gap-0.5 whitespace-nowrap text-xs font-bold text-blue-600 transition hover:text-blue-800 sm:gap-1 sm:text-sm"
        >
          جزئیات درس

          <ChevronLeft size={16} className="sm:h-[18px] sm:w-[18px]" />
        </button>

      </div>
    </div>
  );
};

export default CourseCard;