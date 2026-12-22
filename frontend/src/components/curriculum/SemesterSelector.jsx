import { CalendarDays } from "lucide-react";
import { toPersianDigits } from "@/lib/persian";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

const SemesterSelector = ({ semester, onSemesterChange }) => {
  return (
    <Select
      dir="rtl"
      value={String(semester)}
      onValueChange={(value) => onSemesterChange(Number(value))}
    >
      <SelectTrigger className="h-10 w-[105px] rounded-full border border-blue-200 bg-white px-2.5 text-blue-950 shadow-sm focus:ring-0 sm:h-11 sm:w-[120px] sm:px-3">

        <span className="flex items-center gap-1.5 sm:gap-2">

          <CalendarDays
            size={18}
            className="shrink-0 text-blue-600 sm:h-[21px] sm:w-[21px]"
          />

          <span className="text-sm font-semibold sm:text-lg">
            ترم
          </span>

          <span className="text-sm font-semibold sm:text-[17px]">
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
        className="max-h-[260px] min-w-[105px] rounded-xl border-blue-100 p-1 shadow-lg sm:min-w-[120px]"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
          <SelectItem
            key={s}
            value={String(s)}
            className="h-8 cursor-pointer px-3 py-0 text-sm font-semibold"
          >
            ترم {toPersianDigits(s)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SemesterSelector;