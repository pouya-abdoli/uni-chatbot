import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Layers3,
  Lightbulb,
  Hash,
} from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

// Relation section styles
const relationStyles = {
  prereq: {
    title: "text-red-800",
    dot: "bg-red-600",
    chip: "bg-rose-50 text-rose-800 hover:bg-rose-100",
  },

  coreq: {
    title: "text-emerald-800",
    dot: "bg-emerald-600",
    chip: "bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
  },

  dependent: {
    title: "text-blue-800",
    dot: "bg-blue-600",
    chip: "bg-blue-50 text-blue-700 hover:bg-blue-100",
  },
};

// Relation group
function RelationSection({
  title,
  courses = [],
  tone,
  emptyText,
  onSelectCourse,
}) {
  const styles = relationStyles[tone] || relationStyles.dependent;

  return (
    <section className="border-t border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
      {/* Section header */}
      <div className="mb-2 flex items-center gap-2 sm:mb-3">
        <span
          className={`size-2 shrink-0 rounded-full sm:size-2.5 ${styles.dot}`}
        />

        <h3 className={`text-sm font-bold sm:text-base ${styles.title}`}>
          {title}
        </h3>

        <span className="mr-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 sm:text-xs">
          {toPersianDigits(courses.length)}
        </span>
      </div>

      {/* Course chips */}
      {courses.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {courses.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelectCourse(String(item.code))}
              className={`
                inline-flex max-w-full items-center
                rounded-full px-2.5 py-1.5
                text-right text-[11px] font-bold
                transition-colors
                sm:px-3 sm:py-2 sm:text-xs
                ${styles.chip}
              `}
            >
              <span className="break-words">{item.title}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-xs leading-6 text-slate-400 sm:text-sm">
          {emptyText}
        </p>
      )}
    </section>
  );
}

// Course information tile
function InfoTile({ icon: Icon, children }) {
  return (
    <div
      className="
        flex min-w-0 flex-col items-center justify-center
        gap-1 rounded-xl
        px-1 py-1 text-center
        sm:gap-2 sm:px-2 sm:py-4
      "
    >
      <Icon
        className="
          size-4 shrink-0 text-blue-700
          sm:size-7
        "
      />

      <span className="break-words text-[10px] font-bold text-slate-700 sm:text-sm">
        {children}
      </span>
    </div>
  );
}

// Main course details panel
export default function CourseDetails({
  course,
  prerequisites = [],
  corequisites = [],
  dependentCourses = [],
  onSelectCourse,
}) {
  // Empty state
  if (!course) {
    return (
      <aside
        dir="rtl"
        className="
          flex min-h-[140px] min-w-0
          flex-col items-center justify-center
          gap-3 rounded-2xl
          border border-[#e5eafb] bg-white
          p-4 text-center shadow-sm
          sm:min-h-[180px] sm:p-6
          xl:h-full
        "
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-blue-50">
          <BookOpen className="size-6 text-blue-600" />
        </div>

        <p className="text-xs leading-6 text-slate-500 sm:text-sm">
          برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.
        </p>
      </aside>
    );
  }

  const Icon = courseIcons[String(course.code)] || BookOpen;

  return (
    <aside
      dir="rtl"
      className="
        flex min-h-0 min-w-0 flex-col
        overflow-hidden rounded-2xl
        border border-[#e5eafb] bg-white shadow-sm
        xl:h-full xl:overflow-y-auto xl:rounded-[22px]
      "
    >
      {/* Course header */}
      <div
        className="
          flex shrink-0 items-center gap-3
          bg-gradient-to-br from-[#286bc8] to-[#073d8d]
          px-3 py-3 text-white
          sm:gap-4 sm:px-5 sm:py-4
        "
      >
        {/* Course icon */}
        <div
          className="
            flex size-11 shrink-0 items-center justify-center
            rounded-xl border border-white/20 bg-white/10
            sm:size-14 sm:rounded-2xl
          "
        >
          <Icon className="size-7 sm:size-10" />
        </div>

        {/* Course title */}
        <div className="min-w-0 flex-1">
          <h2
            className="
              break-words text-base font-black leading-7
              sm:text-lg
            "
          >
            {course.title}
          </h2>
        </div>
      </div>

      {/* Course information - 4 columns */}
      <div
        className="
          grid shrink-0 grid-cols-4
          gap-1.5 p-3 sm:gap-3 sm:p-5
        "
      >

        <InfoTile icon={Layers3}>
          {toPersianDigits(course.credits)} واحد
        </InfoTile>

        <InfoTile icon={CalendarDays}>
          ترم {toPersianDigits(course.semester)}
        </InfoTile>

        <InfoTile icon={GraduationCap}>{course.type || "نامشخص"}</InfoTile>

        <InfoTile icon={Hash}>
          <span className="block" dir="ltr">
            {toPersianDigits(course.code)}
          </span>
        </InfoTile>
      </div>

      {/* Course description */}
      {course.description && (
        <div
          className="
            mx-3 mb-3 shrink-0 rounded-xl
            bg-[#f8faff] px-3 py-2
            text-xs leading-6 text-slate-600
            sm:mx-5 sm:mb-4 sm:text-sm
          "
        >
          {course.description}
        </div>
      )}

      {/* Prerequisites */}
      <RelationSection
        title="پیش‌نیازها"
        courses={prerequisites}
        tone="prereq"
        emptyText="این درس پیش‌نیاز ندارد."
        onSelectCourse={onSelectCourse}
      />

      {/* Dependent courses */}
      <RelationSection
        title="دروس دارای این پیش‌نیاز"
        courses={dependentCourses}
        tone="dependent"
        emptyText="هیچ درسی به این درس وابسته نیست."
        onSelectCourse={onSelectCourse}
      />

      {/* Corequisites */}
      <RelationSection
        title="هم‌نیازها"
        courses={corequisites}
        tone="coreq"
        emptyText="این درس هم‌نیاز ندارد."
        onSelectCourse={onSelectCourse}
      />

      {/* Footer tip */}
      <div
        className="
          mx-3 mb-3 mt-auto
          flex shrink-0 items-start gap-2
          rounded-xl border border-[#dce7ff]
          bg-[#edf3ff] p-3
          sm:mx-5 sm:mb-5
        "
      >
        <Lightbulb className="mt-0.5 size-5 shrink-0 text-amber-500" />

        <p className="text-[11px] leading-5 text-[#526b99] sm:text-[13px]">
          برای مشاهده جزئیات هر درس، روی گره آن در نمودار یا نام درس در این بخش
          کلیک کنید.
        </p>
      </div>
    </aside>
  );
}
