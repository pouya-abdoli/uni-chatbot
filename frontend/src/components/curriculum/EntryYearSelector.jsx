import { GraduationCap, ChevronDown } from "lucide-react";

const EntryYearSelector = () => {
  return (
    <div className="box-border flex h-9 shrink-0 items-center gap-2 rounded-full border border-blue-200 bg-white px-3 text-sm shadow-sm sm:gap-3 sm:px-5 sm:text-base">
      <GraduationCap
        size={18}
        className="shrink-0 text-blue-600 sm:h-[21px] sm:w-[21px]"
      />

      <span className="font-bold">ورودی</span>

      <span className="font-extrabold">۱۴۰۲</span>

      <ChevronDown size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" />
    </div>
  );
};

export default EntryYearSelector;
