import { CalendarDays } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

// Convert English numbers to Persian numbers
const toPersianDigits = (number) =>
  String(number).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const SemesterSelector = ({ semester, onSemesterChange }) => {
  return (
    <Select
      dir="rtl"
      value={String(semester)}
      onValueChange={(value) => onSemesterChange(Number(value))}
    >
      <SelectTrigger className="data-[size=default]:h-11 w-[120px] rounded-full border border-blue-200 bg-white px-3 text-blue-950 shadow-sm focus:ring-0">
        <span className="flex items-center gap-2">
          <CalendarDays size={21} className="text-blue-600" />

          <span className="text-[18px] font-semibold">ترم</span>

          <span className="text-[17px] font-semibold">
            {toPersianDigits(semester)}
          </span>
        </span>
      </SelectTrigger>

      <SelectContent
        dir="rtl"
        side="bottom"
        sideOffset={6}
        align="end"
        alignItemWithTrigger={false}
        className="max-h-[260px] min-w-[120px] rounded-xl border-blue-100 p-1 shadow-lg"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
          <SelectItem
            key={s}
            value={String(s)}
            className="h-7 cursor-pointer px-3 py-0 text-sm font-semibold"
          >
            ترم {toPersianDigits(s)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SemesterSelector;
