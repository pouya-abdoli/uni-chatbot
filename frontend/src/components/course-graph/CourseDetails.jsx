import { BookOpen, CalendarDays, GraduationCap, Layers3, Lightbulb } from "lucide-react";
import { courseIcons } from "@/constants/courseIcons";

function RelationSection({ title, courses, tone, onSelectCourse, emptyText }) {
  const prereq = tone === "prereq";
  const titleColor = prereq ? "text-blue-800" : "text-violet-800";
  const dot = prereq ? "bg-blue-600" : "bg-violet-500";
  const chip = prereq ? "bg-[#edf3ff] text-[#183b7c] hover:bg-[#e1ebff]" : "bg-[#f3efff] text-[#4c3685] hover:bg-[#ebe4ff]";
  return <section className="border-t border-[#edf0f8] px-5 py-4">
    <div className="mb-3 flex items-center gap-2"><span className={`size-[10px] rounded-full ${dot}`} /><h3 className={`text-base font-black ${titleColor}`}>{title}</h3><span className="mr-auto rounded-full bg-slate-50 px-2 py-0.5 text-[11px] font-bold">{courses.length}</span></div>
    {courses.length ? <div className="flex flex-wrap gap-2">{courses.map((item) => { const Icon = courseIcons[String(item.code)] || BookOpen; return <button key={item.code} type="button" onClick={() => onSelectCourse(String(item.code))} className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-2 text-right text-xs font-bold ${chip}`}><Icon size={16} className="shrink-0" /><span className="truncate">{item.title}</span></button>; })}</div> : <p className="text-sm leading-7 text-slate-400">{emptyText}</p>}
  </section>;
}

export default function CourseDetails({ course, prerequisites = [], corequisites = [], onSelectCourse }) {
  if (!course) return <aside className="flex h-full min-h-0 items-center justify-center rounded-[22px] bg-white p-6 text-center text-sm text-slate-500">برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.</aside>;
  const Icon = courseIcons[String(course.code)] || BookOpen;
  const isOptional = course.type === "اختیاری";
  return <aside className="flex h-full min-h-0 min-w-0 flex-col overflow-y-auto rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]">
    <div className="relative flex min-h-[112px] shrink-0 items-center justify-between gap-3 bg-gradient-to-br from-[#286bc8] to-[#073d8d] px-5 py-4 text-white">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Icon size={34} /></div>
      <div className="min-w-0 flex-1"><span className="mb-1 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px]">{course.type}</span><h2 className="text-lg font-black leading-7">{course.title}</h2><p className="mt-1 text-xs text-blue-100">{course.credits} واحد</p></div>
    </div>
    <div className="grid shrink-0 grid-cols-3 gap-2 px-4 py-4">
      <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl bg-[#f1f4ff] p-2 text-center"><Layers3 size={21} className="text-blue-700" /><span className="mt-2 text-xs font-bold">{course.credits} واحد</span></div>
      <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl bg-[#f1f4ff] p-2 text-center"><CalendarDays size={21} className="text-blue-700" /><span className="mt-2 text-xs font-bold">ترم {course.semester}</span></div>
      <div className="flex min-h-[82px] flex-col items-center justify-center rounded-xl bg-[#f1f4ff] p-2 text-center"><GraduationCap size={21} className="text-blue-700" /><span className="mt-2 text-xs font-bold">{isOptional ? "اختیاری" : "الزامی"}</span></div>
    </div>
    {course.description && <div className="mx-4 mb-2 shrink-0 rounded-xl bg-[#f8faff] px-3 py-2 text-xs leading-6 text-slate-500">{course.description}</div>}
    <RelationSection title="پیش‌نیازها" courses={prerequisites} tone="prereq" emptyText="این درس پیش‌نیاز ثبت‌شده‌ای ندارد." onSelectCourse={onSelectCourse} />
    <RelationSection title="هم‌نیازها" courses={corequisites} tone="coreq" emptyText="این درس هم‌نیاز ثبت‌شده‌ای ندارد." onSelectCourse={onSelectCourse} />
    <div className="mx-4 mb-4 mt-auto flex shrink-0 items-start gap-2 rounded-xl border border-[#dce7ff] bg-[#edf3ff] px-3 py-3 text-blue-800"><Lightbulb size={22} className="mt-0.5 shrink-0" /><div><h3 className="text-sm font-black">نکته</h3><p className="mt-1 text-[11px] leading-5 text-[#526b99]">برای مشاهده جزئیات هر درس، روی گره آن در نمودار کلیک کنید.</p></div></div>
  </aside>;
}
