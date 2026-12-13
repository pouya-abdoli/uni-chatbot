import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Layers3,
  Lightbulb,
} from "lucide-react";
import { courseIcons } from "@/constants/courseIcons";

/**
 * Renders one relation group (prerequisites, dependent courses,
 * or corequisites) as a list of clickable course chips.
 * Colors are driven by tone.
 */
function RelationSection({ title, courses, tone, onSelectCourse, emptyText }) {
  const prereq = tone === "prereq";
  const coreq = tone === "coreq";

  // Pre-compute tone-dependent classes.
  const titleColor = prereq
    ? "text-red-800"
    : coreq
      ? "text-emerald-800"
      : "text-blue-800";

  const dot = prereq ? "bg-red-600" : coreq ? "bg-emerald-600" : "bg-blue-600";

  const chip = prereq
    ? "bg-[#fff1f2] text-[#9f1239] hover:bg-[#ffe4e6]"
    : coreq
      ? "bg-[#ecfdf5] text-[#065f46] hover:bg-[#d1fae5]"
      : "bg-[#eff6ff] text-[#1d4ed8] hover:bg-[#dbeafe]";

  return (
    <section className="border-t border-[#edf0f8] px-5 py-4">
      {/* Section header: colored dot + title + count badge */}
      <div className="mb-3 flex items-center gap-2">
        <span className={`size-[10px] rounded-full ${dot}`} />
        <h3 className={`text-base font-black ${titleColor}`}>{title}</h3>
        <span className="mr-auto rounded-full bg-slate-50 px-2 py-0.5 text-[11px] font-bold">
          {courses.length}
        </span>
      </div>

      {courses.length ? (
        // Each chip selects that course in the graph.
        <div className="flex flex-wrap gap-2">
          {courses.map((item) => {
            // Fall back to a generic book icon when a course has no mapped icon.
            const Icon = courseIcons[String(item.code)] || BookOpen;

            return (
              <button
                key={item.code}
                type="button"
                onClick={() => onSelectCourse(String(item.code))}
                className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-2 text-right text-xs font-bold ${chip}`}
              >
                <span className="truncate">{item.title}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-sm leading-7 text-slate-400">{emptyText}</p>
      )}
    </section>
  );
}

/**
 * Sidebar panel showing the currently selected course:
 * header, key facts, optional description, and its
 * prerequisite, dependent course, and corequisite relations.
 */
export default function CourseDetails({
  course,
  prerequisites = [],
  corequisites = [],
  dependentCourses = [],
  onSelectCourse,
}) {
  // Empty state: nothing selected in the graph yet.
  if (!course)
    return (
      <aside className="flex h-full min-h-0 items-center justify-center rounded-[22px] bg-white p-6 text-center text-sm text-slate-500">
        برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.
      </aside>
    );

  // Fall back to a generic book icon when the course has no mapped icon.
  const Icon = courseIcons[String(course.code)] || BookOpen;

  return (
    <aside className="flex h-full min-h-0 min-w-0 flex-col overflow-y-auto rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]">
      {/* Header: icon, course title */}
      <div className="relative flex min-h-[60px] shrink-0 items-center justify-between gap-3 bg-gradient-to-br from-[#286bc8] to-[#073d8d] px-5 py-4 text-white">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/12">
          <Icon size={40} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-black leading-7">{course.title}</h2>
        </div>
      </div>

      {/* Quick facts: credits / semester / type in three equal tiles */}
      <div className="grid shrink-0 grid-cols-3 gap-2 px-5">
        <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl p-2 text-center">
          <Layers3 size={30} className="text-blue-700" />
          <span className="mt-2 text-[14px] font-bold">
            {course.credits} واحد
          </span>
        </div>

        <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl p-2 text-center">
          <CalendarDays size={30} className="text-blue-700" />
          <span className="mt-2 text-[14px] font-bold">
            ترم {course.semester}
          </span>
        </div>

        <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl p-2 text-center">
          <GraduationCap size={30} className="text-blue-700" />
          <span className="mt-2 text-[14px] font-bold">{course.type}</span>
        </div>
      </div>

      {/* Optional free-text description, rendered only when present */}
      {course.description && (
        <div className="mx-4 mb-2 shrink-0 rounded-xl bg-[#f8faff] px-3 py-2 text-xs leading-6 text-slate-500">
          {course.description}
        </div>
      )}

      {/* Prerequisite relations */}
      <RelationSection
        title="پیش‌نیازها"
        courses={prerequisites}
        tone="prereq"
        emptyText="این درس پیش‌نیاز ندارد."
        onSelectCourse={onSelectCourse}
      />

      {/* Courses that depend on this course */}
      <RelationSection
        title="دروس دارای این پیش‌نیاز"
        courses={dependentCourses}
        tone="dependent"
        emptyText="هیچ درسی به این درس وابسته نیست."
        onSelectCourse={onSelectCourse}
      />

      {/* Corequisite relations */}
      <RelationSection
        title="هم‌نیازها"
        courses={corequisites}
        tone="coreq"
        emptyText="این درس هم‌نیاز ندارد."
        onSelectCourse={onSelectCourse}
      />

      {/* Footer tip, pinned to the bottom with mt-auto */}
      <div className="mx-4 mb-4 mt-auto flex shrink-0 items-start gap-2 rounded-xl border border-[#dce7ff] bg-[#edf3ff] px-3 py-3 text-blue-800">
        <Lightbulb size={22} className="mt-0.5 shrink-0" />
        <div>
          <h3 className="text-sm font-black">نکته</h3>
          <p className="mt-1 text-[11px] leading-5 text-[#526b99]">
            برای مشاهده جزئیات هر درس، روی گره آن در نمودار کلیک کنید.
          </p>
        </div>
      </div>
    </aside>
  );
}
