import { useCallback, useEffect, useRef } from "react";

export default function useGraphCamera({ graphRef, graphData, selectedCourseCode }) {
  const pendingFocusRef = useRef(null);
  const hasInitialFitRef = useRef(false);

  const focusOnNode = useCallback((node) => {
    const graph = graphRef.current;
    if (!graph || !node) return;

    if (![node.x, node.y, node.z].every(Number.isFinite)) {
      pendingFocusRef.current = String(node.id);
      graph.d3ReheatSimulation();
      return;
    }

    const target = { x: node.x, y: node.y, z: node.z };
    graph.cameraPosition(
      { x: target.x, y: target.y, z: target.z + 180 },
      target,
      800,
    );
    pendingFocusRef.current = null;
  }, [graphRef]);

  useEffect(() => {
    if (!selectedCourseCode) return;
    const node = graphData.nodes.find(
      (item) => String(item.code ?? item.id) === String(selectedCourseCode),
    );
    if (node) focusOnNode(node);
  }, [selectedCourseCode, graphData.nodes, focusOnNode]);

  const zoomGraph = useCallback((factor) => {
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
  }, [graphRef]);

  const zoomIn = useCallback(() => zoomGraph(1.35), [zoomGraph]);
  const zoomOut = useCallback(() => zoomGraph(0.74), [zoomGraph]);

  const resetView = useCallback(() => {
    const graph = graphRef.current;
    if (!graph) return;
    pendingFocusRef.current = null;
    graph.controls()?.reset?.();
    requestAnimationFrame(() => graph.zoomToFit(700, 150));
    hasInitialFitRef.current = true;
  }, [graphRef]);

  const handleEngineStop = useCallback(() => {
    if (pendingFocusRef.current) {
      const node = graphData.nodes.find((item) => String(item.id) === pendingFocusRef.current);
      if (node) focusOnNode(node);
      return;
    }
    if (!hasInitialFitRef.current) {
      graphRef.current?.zoomToFit(800, 150);
      hasInitialFitRef.current = true;
    }
  }, [focusOnNode, graphData.nodes, graphRef]);

  return { focusOnNode, zoomIn, zoomOut, resetView, handleEngineStop };
}
