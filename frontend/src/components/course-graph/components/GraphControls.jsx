import {
  Maximize,
  Minimize,
  Minus,
  Plus,
  RotateCcw,
  Eye,
  EyeOff,
} from "lucide-react";

export default function GraphControls({
  isFullscreen,
  onToggleFullscreen,
  onZoomIn,
  onZoomOut,
  onReset,
  showAllCourses,
  onToggleAllCourses,
}) {
  const buttonClass = `
    flex size-8 items-center justify-center
    transition-colors
    hover:bg-blue-600/30 hover:text-blue-300
    sm:size-10
  `;

  const divider = <span className="mx-1.5 h-px bg-white/10 sm:mx-2" />;

  return (
    <div
      className="
        absolute left-2 top-2 z-10
        flex flex-col overflow-hidden rounded-lg
        border border-white/10 bg-[#111827]/95
        text-white shadow-lg backdrop-blur
        sm:left-4 sm:top-4 sm:rounded-xl
      "
    >
      <button
        type="button"
        onClick={onToggleFullscreen}
        className={buttonClass}
        aria-label="تمام صفحه"
        title="تمام صفحه"
      >
        {isFullscreen ? (
          <Minimize className="size-4 sm:size-[18px]" />
        ) : (
          <Maximize className="size-4 sm:size-[18px]" />
        )}
      </button>

      {divider}

      <button
        type="button"
        onClick={onZoomIn}
        className={buttonClass}
        aria-label="بزرگ‌نمایی"
        title="بزرگ‌نمایی"
      >
        <Plus className="size-4 sm:size-5" />
      </button>

      {divider}

      <button
        type="button"
        onClick={onZoomOut}
        className={buttonClass}
        aria-label="کوچک‌نمایی"
        title="کوچک‌نمایی"
      >
        <Minus className="size-4 sm:size-5" />
      </button>

      {divider}

      <button
        type="button"
        onClick={onToggleAllCourses}
        className={`${buttonClass} ${
          showAllCourses ? "bg-blue-600/20 text-blue-300" : ""
        }`}
        aria-label={
          showAllCourses ? "پنهان کردن سایر دروس" : "نمایش همه دروس"
        }
        aria-pressed={showAllCourses}
        title={showAllCourses ? "پنهان کردن سایر دروس" : "نمایش همه دروس"}
      >
        {showAllCourses ? (
          <Eye className="size-4 sm:size-[18px]" />
        ) : (
          <EyeOff className="size-4 sm:size-[18px]" />
        )}
      </button>

      {divider}

      <button
        type="button"
        onClick={onReset}
        className={buttonClass}
        aria-label="بازنشانی نما"
        title="بازنشانی نما"
      >
        <RotateCcw className="size-4 sm:size-[18px]" />
      </button>
    </div>
  );
}