import { useEffect, useState } from "react";

export default function useGraphDimensions(containerRef) {
  const [dimensions, setDimensions] = useState({ width: 900, height: 560 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setDimensions({
        width: Math.max(280, Math.floor(entry.contentRect.width)),
        height: Math.max(320, Math.floor(entry.contentRect.height)),
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [containerRef]);

  return dimensions;
}
