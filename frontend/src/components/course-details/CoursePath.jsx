import { useNavigate } from "react-router";
import { GitFork } from "lucide-react";

import Card from "./Card";
import { toPersianDigits } from "@/lib/persian";

function RelationSection({
  title,
  courses = [],
  tone,
  emptyText,
  onSelectCourse,
}) {
  const prereq = tone === "prereq";
  const coreq = tone === "coreq";

  const titleColor = prereq
    ? "text-red-800"
    : coreq
      ? "text-emerald-800"
      : "text-blue-800";

  const dot = prereq
    ? "bg-red-600"
    : coreq
      ? "bg-emerald-600"
      : "bg-blue-600";

  const chip = prereq
    ? "bg-[#fff1f2] text-[#9f1239] hover:bg-[#ffe4e6]"
    : coreq
      ? "bg-[#ecfdf5] text-[#065f46] hover:bg-[#d1fae5]"
      : "bg-[#eff6ff] text-[#1d4ed8] hover:bg-[#dbeafe]";

  return (
    <section className="border-t border-[#edf0f8] px-1 py-3 sm:px-3 sm:py-4">
      <div className="mb-2 flex items-center gap-2 sm:mb-3">
        <span className={`size-2 shrink-0 rounded-full sm:size-[10px] ${dot}`} />

        <h3 className={`text-sm font-black sm:text-base ${titleColor}`}>
          {title}
        </h3>
      </div>

      {courses.length ? (
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {courses.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelectCourse(String(item.code))}
              className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1.5 text-right text-xs font-bold transition-colors sm:px-3 sm:py-2 ${chip}`}
            >
              <span className="break-words">
                {toPersianDigits(item.title)}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-xs leading-6 text-slate-400 sm:text-sm sm:leading-7">
          {emptyText}
        </p>
      )}
    </section>
  );
}

const CoursePath = ({
  prerequisites = [],
  requiredBy = [],
  corequisites = [],
}) => {
  const navigate = useNavigate();

  const handleSelectCourse = (code) => {
    navigate(`/course-details/${code}`);
  };

  return (
    <Card icon={GitFork} title="مسیر درس">
      <RelationSection
        title="پیش‌نیازها"
        courses={prerequisites}
        tone="prereq"
        emptyText="این درس پیش‌نیاز ندارد."
        onSelectCourse={handleSelectCourse}
      />

      <RelationSection
        title="دروس دارای این پیش‌نیاز"
        courses={requiredBy}
        tone="dependent"
        emptyText="هیچ درسی به این درس وابسته نیست."
        onSelectCourse={handleSelectCourse}
      />

      <RelationSection
        title="هم‌نیازها"
        courses={corequisites}
        tone="coreq"
        emptyText="این درس هم‌نیاز ندارد."
        onSelectCourse={handleSelectCourse}
      />
    </Card>
  );
};

export default CoursePath;