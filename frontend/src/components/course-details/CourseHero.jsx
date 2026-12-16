import { CalendarDays, GraduationCap, Hash, Layers, Network } from "lucide-react";

import { courseIcons } from "@/constants/courseIcons";
import { toPersianDigits } from "@/lib/persian";

const NUMBER_WORDS = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه", "ده"];

const CourseHero = ({ course }) => {
  const Icon = course.code === "4628132653" ? Network : (courseIcons[course.code] ?? Network);
  const unlocked = course.required_by.length;

  const facts = [
    { label: "تعداد واحد", value: `${toPersianDigits(course.credits)} واحد`, icon: Layers },
    { label: "ترم پیشنهادی", value: `ترم ${toPersianDigits(course.semester)}`, icon: CalendarDays },
    { label: "نوع درس", value: course.type, icon: GraduationCap },
    { label: "کد درس", value: toPersianDigits(course.code), icon: Hash },
  ];

  return (
    <section className="rounded-3xl bg-linear-to-br from-[#2a6bc8] to-[#073d8f] p-6 text-white lg:px-10">
      <div className="flex items-center gap-5">
        <div className="rounded-3xl border border-white/20 bg-white/10 p-4">
          <Icon className="size-11" />
        </div>
        <div>
          <h2 className="text-3xl font-black">{course.title}</h2>
          <p className="mt-2 text-blue-100">
            درس {course.type} مهندسی کامپیوتر
            {unlocked > 0 &&
              `، پایه‌ی ${NUMBER_WORDS[unlocked] ?? toPersianDigits(unlocked)} درس بعدی`}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/20 pt-4 md:grid-cols-4">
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
