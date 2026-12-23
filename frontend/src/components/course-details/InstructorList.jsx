import { User, Users } from "lucide-react";

import Card from "./Card";

const InstructorList = ({ instructors = [] }) => (
  <Card icon={Users} title="اساتید ارائه‌دهنده">
    {instructors.length === 0 ? (
      <p className="text-xs text-slate-500 sm:text-sm">
        هنوز استادی ثبت نشده است.
      </p>
    ) : (
      <ul className="space-y-2">
        {instructors.map((name) => (
          <li
            key={name}
            className="flex items-center gap-2 text-xs sm:text-sm"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 sm:size-8">
              <User className="size-4 text-brand sm:size-5" />
            </span>

            {name}
          </li>
        ))}
      </ul>
    )}
  </Card>
);

export default InstructorList;