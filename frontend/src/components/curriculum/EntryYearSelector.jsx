import { GraduationCap, ChevronDown } from "lucide-react";

const EntryYearSelector = () => {
  return (
    <div className="flex h-11 items-center gap-3 rounded-full border border-blue-200 bg-white px-5 shadow-sm">
      <GraduationCap size={21} className="text-blue-600" />

      <span className="font-bold">ورودی</span>

      <span className="font-extrabold">۱۴۰۲</span>

      <ChevronDown size={18} />
    </div>
  );
};

export default EntryYearSelector;
