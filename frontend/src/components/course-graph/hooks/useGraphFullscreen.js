import { useCallback, useEffect, useState } from "react";

export default function useGraphFullscreen(panelRef) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const sync = () => setIsFullscreen(document.fullscreenElement === panelRef.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, [panelRef]);

  const toggleFullscreen = useCallback(async () => {
    const panel = panelRef.current;
    if (!panel) return;
    try {
      if (document.fullscreenElement === panel) await document.exitFullscreen();
      else await panel.requestFullscreen();
    } catch (error) {
      console.error("Could not toggle graph fullscreen:", error);
    }
  }, [panelRef]);

  return { isFullscreen, toggleFullscreen };
}
