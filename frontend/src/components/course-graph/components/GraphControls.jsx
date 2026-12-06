import { Maximize, Minimize, Minus, Plus, RotateCcw } from "lucide-react";

export default function GraphControls({ isFullscreen, onToggleFullscreen, onZoomIn, onZoomOut, onReset }) {
  const buttonClass = "flex size-10 items-center justify-center transition hover:bg-blue-600/30 hover:text-blue-300";
  return (
    <div className="absolute left-4 top-4 z-10 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111827]/95 text-white shadow-lg backdrop-blur">
      <button type="button" onClick={onToggleFullscreen} className={buttonClass} aria-label="تمام صفحه">
        {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
      </button>
      <span className="mx-2 h-px bg-white/10" />
      <button type="button" onClick={onZoomIn} className={buttonClass} aria-label="بزرگ‌نمایی"><Plus size={20} /></button>
      <span className="mx-2 h-px bg-white/10" />
      <button type="button" onClick={onZoomOut} className={buttonClass} aria-label="کوچک‌نمایی"><Minus size={20} /></button>
      <span className="mx-2 h-px bg-white/10" />
      <button type="button" onClick={onReset} className={buttonClass} aria-label="بازنشانی نما"><RotateCcw size={18} /></button>
    </div>
  );
}
