import { useCallback, useEffect, useRef } from "react";
import { getId } from "../utils/graphUtils";

// Closest / farthest the camera may sit from the focused group (world units).
const MIN_DISTANCE = 150;
const MAX_DISTANCE = 900;

// Extra room around the nodes: labels are wider than the spheres, and the
// legend + controls cover part of the canvas.
const LABEL_PADDING = 45;
const VIEW_MARGIN = 1.05;

const nodeCode = (node) => String(node.code ?? node.id);

export default function useGraphCamera({
  graphRef,
  graphData,
  selectedCourseCode,
  refitKey, // change this value to re-frame the selection (e.g. the eye toggle)
}) {
  const hasInitialFitRef = useRef(false);
  const pendingFitRef = useRef(false);

  // Always read the latest data inside callbacks without re-creating them.
  const graphDataRef = useRef(graphData);
  graphDataRef.current = graphData;

  /**
   * Moves the camera so the selected course and ALL of its relations are
   * visible. The viewing angle is kept, only position/distance change, and the
   * distance is clamped so the zoom never becomes extreme.
   * Returns false when node positions are not ready yet.
   */
  const fitSelection = useCallback(
    (duration = 700) => {
      const graph = graphRef.current;
      if (!graph || selectedCourseCode == null) return false;

      const selected = String(selectedCourseCode);
      const { nodes, links } = graphDataRef.current;

      const ids = new Set([selected]);
      links.forEach((link) => {
        const source = getId(link.source);
        const target = getId(link.target);
        if (source === selected) ids.add(target);
        else if (target === selected) ids.add(source);
      });

      const focused = nodes.filter((node) => ids.has(nodeCode(node)));
      if (!focused.length) return false;

      if (!focused.every((n) => [n.x, n.y, n.z].every(Number.isFinite))) {
        return false;
      }

      // Bounding sphere of the focused nodes.
      const center = { x: 0, y: 0, z: 0 };
      focused.forEach((n) => {
        center.x += n.x;
        center.y += n.y;
        center.z += n.z;
      });
      center.x /= focused.length;
      center.y /= focused.length;
      center.z /= focused.length;

      let radius = 0;
      focused.forEach((n) => {
        radius = Math.max(
          radius,
          Math.hypot(n.x - center.x, n.y - center.y, n.z - center.z),
        );
      });
      radius += LABEL_PADDING;

      const camera = graph.camera();
      const controls = graph.controls();
      const currentTarget = controls?.target;

      // Distance at which a sphere of this radius fits both vertically and horizontally.
      const halfFovV = ((camera.fov || 40) * Math.PI) / 360;
      const halfFovH = Math.atan(Math.tan(halfFovV) * (camera.aspect || 1));
      const fitDistance =
        (radius / Math.sin(Math.min(halfFovV, halfFovH))) * VIEW_MARGIN;

      const distance = Math.min(MAX_DISTANCE, Math.max(MIN_DISTANCE, fitDistance));

      // Keep the current viewing direction.
      const direction = currentTarget
        ? camera.position.clone().sub(currentTarget)
        : camera.position.clone();

      if (direction.lengthSq() < 1e-6) direction.set(0, 0, 1);
      direction.normalize();

      graph.cameraPosition(
        {
          x: center.x + direction.x * distance,
          y: center.y + direction.y * distance,
          z: center.z + direction.z * distance,
        },
        center,
        duration,
      );

      return true;
    },
    [graphRef, selectedCourseCode],
  );

  // New selection (or refitKey change): move right away, then correct once the
  // layout has settled.
  useEffect(() => {
    if (selectedCourseCode == null) {
      pendingFitRef.current = false;
      return undefined;
    }

    pendingFitRef.current = true;
    const timer = setTimeout(() => fitSelection(700), 250);

    return () => clearTimeout(timer);
  }, [selectedCourseCode, refitKey, fitSelection]);

  const zoomGraph = useCallback(
    (factor) => {
      const graph = graphRef.current;
      const camera = graph?.camera();
      const target = graph?.controls()?.target;
      if (!camera || !target) return;

      const offset = camera.position.clone().sub(target);
      const distance = offset.length();
      if (!distance) return;

      offset.setLength(Math.min(1800, Math.max(35, distance / factor)));
      const position = target.clone().add(offset);

      graph.cameraPosition(
        { x: position.x, y: position.y, z: position.z },
        { x: target.x, y: target.y, z: target.z },
        250,
      );
    },
    [graphRef],
  );

  const zoomIn = useCallback(() => zoomGraph(1.35), [zoomGraph]);
  const zoomOut = useCallback(() => zoomGraph(0.74), [zoomGraph]);

  const resetView = useCallback(() => {
    const graph = graphRef.current;
    if (!graph) return;

    pendingFitRef.current = false;
    graph.controls()?.reset?.();
    requestAnimationFrame(() => graph.zoomToFit(700, 150));
    hasInitialFitRef.current = true;
  }, [graphRef]);

  const handleEngineStop = useCallback(() => {
    if (pendingFitRef.current) {
      if (fitSelection(600)) pendingFitRef.current = false;
      return;
    }

    if (!hasInitialFitRef.current) {
      graphRef.current?.zoomToFit(800, 150);
      hasInitialFitRef.current = true;
    }
  }, [fitSelection, graphRef]);

  return { zoomIn, zoomOut, resetView, handleEngineStop };
}