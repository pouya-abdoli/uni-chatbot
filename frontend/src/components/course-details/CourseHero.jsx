import { CalendarDays, GraduationCap, Hash, Layers, Network } from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

const CourseHero = ({ course }) => {
  const Icon = courseIcons[course.code] ?? Network;
  const unlocked = course.required_by.length;

  const facts = [
    { label: "تعداد واحد", value: `${toPersianDigits(course.credits)} واحد`, icon: Layers },
    { label: "ترم پیشنهادی", value: `ترم ${toPersianDigits(course.semester)}`, icon: CalendarDays },
    { label: "نوع درس", value: course.type, icon: GraduationCap },
    { label: "کد درس", value: toPersianDigits(course.code), icon: Hash },
  ];

  return (
    <section className="rounded-3xl bg-linear-to-bl from-[#2a6bc8] to-[#073d8f] p-6 text-white lg:px-10">
      <div className="flex items-center gap-5">
        <div className="rounded-3xl border border-white/20 bg-white/10 p-5">
          <Icon className="size-14" />
        </div>
        <div>
          <h2 className="text-3xl font-black">{course.title}</h2>
          <p className="mt-2 text-blue-100">
            درس {course.type}
            {unlocked > 0 && `، پیش‌نیاز ${toPersianDigits(unlocked)} درس بعدی`}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 md:grid-cols-4">
        {facts.map(({ label, value, icon: FactIcon }) => (
          <div key={label} className="flex items-center gap-3">
            <FactIcon className="size-7 text-blue-100" />
            <div>
              <dt className="text-sm text-blue-200">{label}</dt>
              <dd className="font-bold">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default CourseHero;
