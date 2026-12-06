import { BookOpen, CalendarDays, GraduationCap, Layers3, Lightbulb } from "lucide-react";
import { courseIcons } from "@/constants/courseIcons";

const RelationSection = ({ title, courses, tone, onSelectCourse, emptyText }) => {
  const styles =
    tone === "prereq"
      ? {
          title: "text-blue-800",
          dot: "bg-blue-600",
          chip: "bg-[#edf3ff] text-[#183b7c] hover:bg-[#e1ebff]",
          icon: "text-blue-700",
          count: "bg-blue-50 text-blue-700",
        }
      : {
          title: "text-violet-800",
          dot: "bg-violet-500",
          chip: "bg-[#f3efff] text-[#4c3685] hover:bg-[#ebe4ff]",
          icon: "text-violet-600",
          count: "bg-violet-50 text-violet-700",
        };

  return (
    <section className="border-t border-[#edf0f8] px-5 py-5">
      <div className="mb-4 flex items-center gap-2">
        <span className={`size-[11px] rounded-full ${styles.dot}`} />
        <h3 className={`text-[17px] font-black ${styles.title}`}>{title}</h3>
        <span className={`mr-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${styles.count}`}>
          {courses.length}
        </span>
      </div>

      {courses.length ? (
        <div className="flex flex-wrap gap-2.5">
          {courses.map((relatedCourse) => {
            const Icon = courseIcons[String(relatedCourse.code)] || BookOpen;

            return (
              <button
                key={relatedCourse.code}
                type="button"
                onClick={() => onSelectCourse(String(relatedCourse.code))}
                title={`نمایش ${relatedCourse.title} در نمودار`}
                className={`inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2.5 text-right text-[13px] font-bold transition ${styles.chip}`}
              >
                <Icon size={17} strokeWidth={1.9} className={`shrink-0 ${styles.icon}`} />
                <span className="truncate">{relatedCourse.title}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-sm leading-7 text-[#8995b2]">{emptyText}</p>
      )}
    </section>
  );
};

const CourseDetails = ({ course, prerequisites = [], corequisites = [], onSelectCourse }) => {
  if (!course) {
    return (
      <aside className="flex min-h-[700px] items-center justify-center rounded-[22px] border border-[#e5eafb] bg-white p-6 text-center text-sm text-[#7181a2] shadow-[0_6px_20px_rgba(37,99,235,0.06)]">
        برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.
      </aside>
    );
  }

  const Icon = courseIcons[String(course.code)] || BookOpen;
  const isOptional = course.type === "اختیاری";

  return (
    <aside className="flex min-h-[700px] min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]">
      {/* Selected course header */}
      <div className="relative flex min-h-[142px] items-center justify-between gap-4 overflow-hidden bg-gradient-to-br from-[#286bc8] via-[#1456ad] to-[#073d8d] px-6 py-6 text-white">
        <div className="pointer-events-none absolute -left-12 -top-20 size-52 rounded-full bg-blue-300/10 blur-3xl" />
        <div className="relative flex size-[68px] shrink-0 items-center justify-center rounded-[18px] border border-white/20 bg-white/10 text-white shadow-inner shadow-white/10">
          <Icon size={43} strokeWidth={1.8} />
        </div>
        <div className="relative min-w-0 flex-1">
          <span className="mb-2 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-blue-50">
            {course.type}
          </span>
          <h2 className="text-[20px] font-black leading-8 sm:text-[22px]">{course.title}</h2>
          <p className="mt-1 text-sm font-semibold text-blue-100">{course.credits} واحد</p>
        </div>
      </div>

      {/* Course facts */}
      <div className="grid grid-cols-3 gap-2.5 px-4 py-5 sm:px-5">
        <div className="flex min-h-[108px] flex-col items-center justify-center rounded-[16px] bg-[#f1f4ff] px-2 py-3 text-center">
          <Layers3 size={24} className="text-[#1456ad]" />
          <span className="mt-2 text-[12px] font-bold text-[#1c3569]">{course.credits} واحد</span>
        </div>
        <div className="flex min-h-[108px] flex-col items-center justify-center rounded-[16px] bg-[#f1f4ff] px-2 py-3 text-center">
          <CalendarDays size={24} className="text-[#1456ad]" />
          <span className="mt-2 text-[12px] font-bold text-[#1c3569]">ترم {course.semester}</span>
        </div>
        <div className="flex min-h-[108px] flex-col items-center justify-center rounded-[16px] bg-[#f1f4ff] px-2 py-3 text-center">
          <GraduationCap size={24} className="text-[#1456ad]" />
          <span className="mt-2 text-[12px] font-bold text-[#1c3569]">
            {isOptional ? "اختیاری" : "الزامی"}
          </span>
        </div>
      </div>

      {course.description && (
        <div className="mx-5 mb-1 rounded-[14px] bg-[#f8faff] px-4 py-3 text-xs leading-7 text-[#617396]">
          {course.description}
        </div>
      )}

      <RelationSection
        title="پیش‌نیازها"
        courses={prerequisites}
        tone="prereq"
        emptyText="این درس پیش‌نیاز ثبت‌شده‌ای ندارد."
        onSelectCourse={onSelectCourse}
      />

      <RelationSection
        title="هم‌نیازها"
        courses={corequisites}
        tone="coreq"
        emptyText="این درس هم‌نیاز ثبت‌شده‌ای ندارد."
        onSelectCourse={onSelectCourse}
      />

      <div className="mx-4 mb-4 mt-auto flex items-start gap-3 rounded-[15px] border border-[#dce7ff] bg-[#edf3ff] px-4 py-3.5 text-[#164b9a] sm:mx-5">
        <Lightbulb size={25} className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <h3 className="text-sm font-black">نکته</h3>
          <p className="mt-1 text-[11px] leading-6 text-[#526b99]">
            برای مشاهده جزئیات هر درس، روی گره آن در نمودار کلیک کنید.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default CourseDetails;
