import { User, Users } from "lucide-react";

import Card from "./Card";

const InstructorList = ({ instructors }) => (
  <Card icon={Users} title="اساتید ارائه‌دهنده">
    {instructors.length === 0 ? (
      <p className="text-sm text-slate-500">هنوز استادی ثبت نشده است.</p>
    ) : (
      <ul className="space-y-2">
        {instructors.map((name) => (
          <li
            key={name}
            className="flex items-center gap-4 font-bold text-navy"
          >
            <span className="rounded-full bg-blue-50 p-2.5">
              <User className="size-5 text-brand" />
            </span>
            {name}
          </li>
        ))}
      </ul>
    )}
  </Card>
);

export default InstructorList;
