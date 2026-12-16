import {
  CalendarDays,
  GraduationCap,
  Hash,
  Layers,
  Network,
} from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

const CourseHero = ({ course }) => {
  const Icon =
    course.code === "4628132653"
      ? Network
      : (courseIcons[course.code] ?? Network);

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
      className="rounded-3xl bg-linear-to-br from-[#2a6bc8] to-[#073d8f] p-6 text-white lg:px-10"
    >
      <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        {/* Course title */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
            <Icon className="size-11" />
          </div>

          <div>
            <h2 className="text-2xl font-black lg:text-3xl">{course.title}</h2>
          </div>
        </div>

        {/* Course information */}
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 xl:flex xl:items-center xl:gap-15">
          {facts.map(({ label, value, icon: FactIcon }) => (
            <div key={label} className="flex items-center gap-3">
              <FactIcon className="size-6 shrink-0 text-blue-100" />

              <div className="flex flex-col items-center justify-center text-center">
                <dt className="text-xs text-blue-200">{label}</dt>

                <dd className="mt-1 whitespace-nowrap font-bold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CourseHero;
