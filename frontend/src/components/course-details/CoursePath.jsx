import { Link } from "react-router";
import { GitFork } from "lucide-react";

import Card from "./Card";

const Chips = ({ label, courses, tone, empty }) => (
  <div className="mb-5">
    <h3 className="mb-3 text-sm font-bold text-slate-500">{label}</h3>
    {courses.length === 0 ? (
      <p className="text-sm text-slate-500">{empty}</p>
    ) : (
      <ul className="flex flex-wrap gap-2">
        {courses.map((course) => (
          <li key={course.code}>
            <Link
              to={`/course-details/${course.code}`}
              className={`block rounded-full px-3 py-1.5 text-xs font-bold ${tone}`}
            >
              {course.title}
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const CoursePath = ({ prerequisites, requiredBy, corequisites }) => (
  <Card icon={GitFork} title="مسیر درس">
    <Chips
      label="پیش‌نیازها"
      courses={prerequisites}
      tone="bg-rose-50 text-rose-800 hover:bg-rose-100"
      empty="این درس پیش‌نیاز ندارد."
    />
    <Chips
      label="درس‌هایی که بعد از آن باز می‌شوند"
      courses={requiredBy}
      tone="bg-blue-50 text-blue-800 hover:bg-blue-100"
      empty="این درس پیش‌نیاز درس دیگری نیست."
    />
    <p className="border-t border-slate-100 pt-4 text-sm font-bold text-emerald-800">
      هم‌نیاز:{" "}
      {corequisites.length
        ? corequisites.map((course) => course.title).join("، ")
        : "این درس هم‌نیاز ندارد."}
    </p>
  </Card>
);

export default CoursePath;
