import { CalendarDays, GraduationCap, Hash, Layers } from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

const CourseHero = ({ course }) => {
  const Icon = courseIcons[course.code];

  const facts = [
    {
      label: "تعداد واحد",
      value: `${toPersianDigits(course.credits)} واحد`,
      icon: Layers,
    },
    {
      label: "ترم پیشنهادی",
      value: `ترم ${toPersianDigits(course.semester)}`,
      icon: CalendarDays,
    },
    {
      label: "نوع درس",
      value: course.type,
      icon: GraduationCap,
    },
    {
      label: "کد درس",
      value: toPersianDigits(course.code),
      icon: Hash,
    },
  ];

  return (
    <section
      dir="rtl"
      className="rounded-2xl bg-linear-to-br from-[#2a6bc8] to-[#073d8f] p-4 text-white sm:rounded-3xl sm:p-6 lg:px-10"
    >
      <div className="flex flex-col gap-5 sm:gap-6 xl:flex-row xl:items-center xl:justify-between">
        {/* Course title */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4 xl:shrink-0">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:size-16 sm:rounded-2xl">
            {Icon && <Icon className="size-8 sm:size-12" />}
          </div>

          <h2 className="text-lg font-black sm:text-2xl">
            {course.title}
          </h2>
        </div>

        {/* Course information */}
        <dl className="grid grid-cols-4 gap-2 sm:gap-4 xl:flex xl:items-center xl:gap-8">
          {facts.map(({ label, value, icon: FactIcon }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col items-center gap-2 text-center xl:flex-row xl:gap-3"
            >
              <FactIcon className="size-4 shrink-0 text-blue-100 sm:size-6" />

              <div className="flex min-w-0 flex-col items-center justify-center text-center">
                <dt className="text-[10px] text-blue-200 sm:text-xs">
                  {label}
                </dt>

                <dd className="mt-1 text-xs font-bold sm:text-base">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CourseHero;