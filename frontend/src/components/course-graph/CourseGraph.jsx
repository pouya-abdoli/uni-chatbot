import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ForceGraph3D from "react-force-graph-3d";
import { Maximize, Minus, Plus, Scan } from "lucide-react";
import { createCourseNode, updateCourseNodeAppearance } from "./CourseNode";

const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

// Colors follow the reference page: blue prerequisite arrows and violet co-requisites.
const getRelationColor = (type, highlighted) => {
  if (type === "prereq") return highlighted ? "#1764d5" : "#8bb2f4";
  if (type === "coreq") return highlighted ? "#8b5cf6" : "#c4b0f5";
  return "#b8c5dc";
};

const CourseGraph = ({ graphData, selectedCourseCode, onSelectCourse }) => {
  const graphRef = useRef(null);
  const panelRef = useRef(null);
  const containerRef = useRef(null);
  const nodeObjectsRef = useRef(new Map());
  const pendingFocusRef = useRef(null);
  const hasInitialFitRef = useRef(false);
  const [dimensions, setDimensions] = useState({ width: 900, height: 620 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setDimensions({
        width: Math.max(320, Math.floor(entry.contentRect.width)),
        height: Math.max(420, Math.floor(entry.contentRect.height)),
      });
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const relationTypesByCode = useMemo(() => {
    const relationTypes = new Map();
    if (!selectedCourseCode) return relationTypes;

    for (const link of graphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);
      if (
        source !== String(selectedCourseCode) &&
        target !== String(selectedCourseCode)
      )
        continue;

      const relatedCode =
        source === String(selectedCourseCode) ? target : source;
      if (!relationTypes.has(relatedCode) || link.type === "coreq") {
        relationTypes.set(relatedCode, link.type);
      }
    }

    return relationTypes;
  }, [graphData.links, selectedCourseCode]);

  const createNodeObject = useCallback((node) => {
    const object = createCourseNode(node);
    nodeObjectsRef.current.set(String(node.id), object);
    return object;
  }, []);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) return;

    graph.d3Force("charge")?.strength(-175);
    graph.d3Force("link")?.distance(88);
    graph.d3ReheatSimulation();
  }, [graphData]);

  useEffect(() => {
    for (const node of graphData.nodes) {
      const object = nodeObjectsRef.current.get(String(node.id));
      if (!object) continue;

      updateCourseNodeAppearance(object, {
        selected: String(node.id) === String(selectedCourseCode),
        relationType: relationTypesByCode.get(String(node.id)),
      });
    }
    graphRef.current?.refresh();
  }, [graphData, relationTypesByCode, selectedCourseCode]);

  const focusOnNode = useCallback((node) => {
    if (!node || !graphRef.current) return;

    const hasPosition =
      Number.isFinite(node.x) &&
      Number.isFinite(node.y) &&
      Number.isFinite(node.z);

    if (!hasPosition) {
      pendingFocusRef.current = String(node.id);
      graphRef.current.d3ReheatSimulation();
      return;
    }

    const target = { x: node.x, y: node.y, z: node.z };
    graphRef.current.cameraPosition(
      { x: target.x, y: target.y, z: target.z + 125 },
      target,
      950,
    );
    pendingFocusRef.current = null;
  }, []);

  useEffect(() => {
    if (!selectedCourseCode) return;
    const selectedNode = graphData.nodes.find(
      (node) => String(node.id) === String(selectedCourseCode),
    );
    if (selectedNode) focusOnNode(selectedNode);
  }, [selectedCourseCode, graphData.nodes, focusOnNode]);

  const fitGraph = useCallback(() => {
    graphRef.current?.zoomToFit(800, 85);
    pendingFocusRef.current = null;
    hasInitialFitRef.current = true;
  }, []);

  const zoomGraph = useCallback((factor) => {
    const currentZoom = graphRef.current?.zoom?.() ?? 1;
    graphRef.current?.zoom?.(currentZoom * factor, 300);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const panel = panelRef.current;
    if (!panel) return;

    try {
      if (document.fullscreenElement === panel) {
        await document.exitFullscreen();
      } else {
        await panel.requestFullscreen?.();
      }
    } catch (error) {
      console.error("Could not toggle graph fullscreen:", error);
    }
  }, []);

  const isHighlightedLink = useCallback(
    (link) =>
      Boolean(selectedCourseCode) &&
      (getId(link.source) === String(selectedCourseCode) ||
        getId(link.target) === String(selectedCourseCode)),
    [selectedCourseCode],
  );

  const linkColor = useCallback(
    (link) => getRelationColor(link.type, isHighlightedLink(link)),
    [isHighlightedLink],
  );

  const handleEngineStop = useCallback(() => {
    if (pendingFocusRef.current) {
      const pendingNode = graphData.nodes.find(
        (node) => String(node.id) === pendingFocusRef.current,
      );
      if (pendingNode) focusOnNode(pendingNode);
      return;
    }

    if (!hasInitialFitRef.current) {
      graphRef.current?.zoomToFit(900, 85);
      hasInitialFitRef.current = true;
    }
  }, [focusOnNode, graphData.nodes]);

  return (
    <section
      ref={panelRef}
      className="course-graph-panel relative min-h-[700px] min-w-0 overflow-hidden rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]"
    >
      <style>{`
        .course-graph-panel:fullscreen { width: 100vw; height: 100vh; border-radius: 0; }
        .course-graph-panel:fullscreen .graph-canvas { height: 100vh; min-height: 100vh; }
      `}</style>
      <div
        ref={containerRef}
        className="graph-canvas relative h-[700px] min-h-[620px] w-full bg-[#030712]"
      >
        <ForceGraph3D
          ref={graphRef}
          graphData={graphData}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="#030712"
          showNavInfo={false}
          nodeId="id"
          nodeLabel={(node) => `${node.title} · ${node.code}`}
          nodeVal={(node) =>
            String(node.id) === String(selectedCourseCode) ? 5 : 2.5
          }
          nodeThreeObject={createNodeObject}
          linkColor={linkColor}
          linkOpacity={0.9}
          linkWidth={(link) => (isHighlightedLink(link) ? 3 : 1.05)}
          linkDirectionalArrowLength={(link) =>
            link.type === "prereq" ? (isHighlightedLink(link) ? 7 : 4) : 0
          }
          linkDirectionalArrowColor={linkColor}
          linkDirectionalArrowRelPos={0.94}
          linkDirectionalArrowResolution={8}
          cooldownTicks={220}
          warmupTicks={50}
          onNodeClick={(node) => onSelectCourse(String(node.code ?? node.id))}
          onEngineStop={handleEngineStop}
          enableNodeDrag
          enableNavigationControls
        />

        {/* Graph controls in the upper-left corner, as in the supplied reference. */}
        <div className="absolute left-4 top-4 z-10 flex flex-col overflow-hidden rounded-[13px] border border-[#e4eafb] bg-white/95 shadow-[0_4px_14px_rgba(30,55,110,0.10)] backdrop-blur">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex size-11 items-center justify-center text-[#203a72] transition hover:bg-blue-50 hover:text-blue-700"
            aria-label="تمام صفحه"
            title="تمام صفحه"
          >
            <Maximize size={19} />
          </button>
          <span className="mx-2 h-px bg-[#edf1fa]" />
          <button
            type="button"
            onClick={() => zoomGraph(1.35)}
            className="flex size-11 items-center justify-center text-[#203a72] transition hover:bg-blue-50 hover:text-blue-700"
            aria-label="بزرگ‌نمایی"
            title="بزرگ‌نمایی"
          >
            <Plus size={21} />
          </button>
          <span className="mx-2 h-px bg-[#edf1fa]" />
          <button
            type="button"
            onClick={() => zoomGraph(0.74)}
            className="flex size-11 items-center justify-center text-[#203a72] transition hover:bg-blue-50 hover:text-blue-700"
            aria-label="کوچک‌نمایی"
            title="کوچک‌نمایی"
          >
            <Minus size={21} />
          </button>
          <span className="mx-2 h-px bg-[#edf1fa]" />
          <button
            type="button"
            onClick={fitGraph}
            className="flex size-11 items-center justify-center text-[#203a72] transition hover:bg-blue-50 hover:text-blue-700"
            aria-label="نمایش کل نمودار"
            title="نمایش کل نمودار"
          >
            <Scan size={19} />
          </button>
        </div>

        {/* Legend */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 rounded-[15px] border border-[#e7ecf8] bg-white/90 px-4 py-3 shadow-[0_4px_14px_rgba(30,55,110,0.06)] backdrop-blur sm:left-6 sm:right-6">
          <span className="flex items-center gap-2 text-[12px] font-bold text-[#344b79]">
            <span className="size-[11px] rounded-full bg-blue-600" />
            درس انتخاب‌شده
          </span>
          <span className="flex items-center gap-2 text-[12px] font-bold text-[#344b79]">
            <span className="h-[3px] w-7 rounded-full bg-blue-500" />
            پیش‌نیاز
          </span>
          <span className="flex items-center gap-2 text-[12px] font-bold text-[#344b79]">
            <span className="h-[3px] w-7 rounded-full bg-violet-500" />
            هم‌نیاز
          </span>
        </div>
      </div>
    </section>
  );
};

export default CourseGraph;
