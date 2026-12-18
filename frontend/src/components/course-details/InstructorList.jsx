import { User, Users } from "lucide-react";

import Card from "./Card";

const InstructorList = ({ instructors }) => (
  <Card icon={Users} title="اساتید ارائه‌دهنده">
    {instructors.length === 0 ? (
      <p className="text-sm text-slate-500">هنوز استادی ثبت نشده است.</p>
    ) : (
      <ul className="space-y-2">
        {instructors.map((name) => (
          <li key={name} className="flex items-center gap-2 text-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50">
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
