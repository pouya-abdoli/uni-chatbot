import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import ForceGraph3D from "react-force-graph-3d";

import { Maximize, Minimize, Minus, Plus, RotateCcw } from "lucide-react";

import { createCourseNode, updateCourseNodeAppearance } from "./CourseNode";

// Get a course ID whether the graph provides an ID or a node object.
const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

// Relationship colors.
const getRelationColor = (type, highlighted) => {
  if (type === "prereq") {
    return highlighted ? "#1764d5" : "#8bb2f4";
  }

  if (type === "coreq") {
    return highlighted ? "#8b5cf6" : "#c4b0f5";
  }

  return "#b8c5dc";
};

const CourseGraph = ({ graphData, selectedCourseCode, onSelectCourse }) => {
  // Graph instance and DOM references.
  const graphRef = useRef(null);
  const panelRef = useRef(null);
  const containerRef = useRef(null);

  // Store Three.js objects for updating node appearances.
  const nodeObjectsRef = useRef(new Map());

  // Handle camera focus before nodes finish positioning.
  const pendingFocusRef = useRef(null);

  const hasInitialFitRef = useRef(false);

  const [dimensions, setDimensions] = useState({
    width: 900,
    height: 620,
  });

  const [isFullscreen, setIsFullscreen] = useState(false);

  // --------------------------------------------------
  // 1. Observe graph container dimensions
  // --------------------------------------------------

  useEffect(() => {
    const container = containerRef.current;

    if (!container || typeof ResizeObserver === "undefined") {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      setDimensions({
        width: Math.max(320, Math.floor(entry.contentRect.width)),
        height: Math.max(420, Math.floor(entry.contentRect.height)),
      });
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // --------------------------------------------------
  // 2. Identify selected course relationships
  // --------------------------------------------------

  const relationTypesByCode = useMemo(() => {
    const relationTypes = new Map();

    if (!selectedCourseCode) return relationTypes;

    for (const link of graphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);

      if (
        source !== String(selectedCourseCode) &&
        target !== String(selectedCourseCode)
      ) {
        continue;
      }

      const relatedCode =
        source === String(selectedCourseCode) ? target : source;

      if (!relationTypes.has(relatedCode) || link.type === "coreq") {
        relationTypes.set(relatedCode, link.type);
      }
    }

    return relationTypes;
  }, [graphData.links, selectedCourseCode]);

  // --------------------------------------------------
  // 3. Create custom course nodes
  // --------------------------------------------------

  const createNodeObject = useCallback((node) => {
    const object = createCourseNode(node);

    nodeObjectsRef.current.set(String(node.id), object);

    return object;
  }, []);

  // --------------------------------------------------
  // 4. Configure graph physics
  // --------------------------------------------------

  useEffect(() => {
    const graph = graphRef.current;

    if (!graph) return;

    graph.d3Force("charge")?.strength(-175);
    graph.d3Force("link")?.distance(88);

    graph.d3ReheatSimulation();
  }, [graphData]);

  // --------------------------------------------------
  // 5. Update node appearance
  // --------------------------------------------------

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

  // --------------------------------------------------
  // 6. Focus camera on a selected course
  // --------------------------------------------------

  const focusOnNode = useCallback((node) => {
    const graph = graphRef.current;

    if (!node || !graph) return;

    const hasPosition =
      Number.isFinite(node.x) &&
      Number.isFinite(node.y) &&
      Number.isFinite(node.z);

    // Wait until the simulation calculates node positions.
    if (!hasPosition) {
      pendingFocusRef.current = String(node.id);

      graph.d3ReheatSimulation();

      return;
    }

    const target = {
      x: node.x,
      y: node.y,
      z: node.z,
    };

    graph.cameraPosition(
      {
        x: target.x,
        y: target.y,
        z: target.z + 125,
      },
      target,
      950,
    );

    pendingFocusRef.current = null;
  }, []);

  // Focus the camera whenever a course is selected.
  useEffect(() => {
    if (!selectedCourseCode) return;

    const selectedNode = graphData.nodes.find(
      (node) => String(node.id) === String(selectedCourseCode),
    );

    if (selectedNode) {
      focusOnNode(selectedNode);
    }
  }, [selectedCourseCode, graphData.nodes, focusOnNode]);

  // --------------------------------------------------
  // 7. Fit the entire graph into the viewport
  // --------------------------------------------------



  // --------------------------------------------------
  // 8. Zoom in and zoom out using the 3D camera
  // --------------------------------------------------

  const zoomGraph = useCallback((factor) => {
    const graph = graphRef.current;

    if (!graph) return;

    const camera = graph.camera();
    const controls = graph.controls();

    // TrackballControls provides the current camera target.
    const target = controls?.target;

    if (!camera || !target) return;

    // Calculate the distance between camera and target.
    const offset = camera.position.clone().sub(target);

    const currentDistance = offset.length();

    if (!currentDistance) return;

    // Calculate the new distance.
    const nextDistance = Math.min(1800, Math.max(35, currentDistance / factor));

    // Preserve camera direction while changing distance.
    offset.setLength(nextDistance);

    const nextPosition = target.clone().add(offset);

    // Animate the camera to its new position.
    graph.cameraPosition(
      {
        x: nextPosition.x,
        y: nextPosition.y,
        z: nextPosition.z,
      },
      {
        x: target.x,
        y: target.y,
        z: target.z,
      },
      250,
    );
  }, []);

  const zoomIn = useCallback(() => {
    zoomGraph(1.35);
  }, [zoomGraph]);

  const zoomOut = useCallback(() => {
    zoomGraph(0.74);
  }, [zoomGraph]);

  // --------------------------------------------------
  // 9. Reset camera and graph view
  // --------------------------------------------------

  const resetView = useCallback(() => {
    const graph = graphRef.current;

    if (!graph) return;

    pendingFocusRef.current = null;

    // Restore the controls' initial camera orientation.
    graph.controls()?.reset?.();

    // Fit all courses into the viewport after reset.
    requestAnimationFrame(() => {
      graph.zoomToFit(800, 85);
    });

    hasInitialFitRef.current = true;
  }, []);

  // --------------------------------------------------
  // 10. Toggle fullscreen
  // --------------------------------------------------

  const toggleFullscreen = useCallback(async () => {
    const panel = panelRef.current;

    if (!panel) return;

    try {
      if (document.fullscreenElement === panel) {
        await document.exitFullscreen();
      } else {
        await panel.requestFullscreen();
      }
    } catch (error) {
      console.error("Could not toggle graph fullscreen:", error);
    }
  }, []);

  // Keep the fullscreen icon synchronized with the browser.
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === panelRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // --------------------------------------------------
  // 11. Highlight selected course relationships
  // --------------------------------------------------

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

  // --------------------------------------------------
  // 12. Handle graph simulation completion
  // --------------------------------------------------

  const handleEngineStop = useCallback(() => {
    // Focus a pending selected node after positions exist.
    if (pendingFocusRef.current) {
      const pendingNode = graphData.nodes.find(
        (node) => String(node.id) === pendingFocusRef.current,
      );

      if (pendingNode) {
        focusOnNode(pendingNode);
      }

      return;
    }

    // Initial view: fit all courses.
    if (!hasInitialFitRef.current) {
      graphRef.current?.zoomToFit(900, 85);

      hasInitialFitRef.current = true;
    }
  }, [focusOnNode, graphData.nodes]);

  // --------------------------------------------------
  // 13. Render
  // --------------------------------------------------

  return (
    <section
      ref={panelRef}
      className="course-graph-panel relative min-h-[700px] min-w-0 overflow-hidden rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]"
    >
      <style>{`
        .course-graph-panel:fullscreen {
          width: 100vw;
          height: 100vh;
          border-radius: 0;
        }

        .course-graph-panel:fullscreen .graph-canvas {
          height: 100vh;
          min-height: 100vh;
        }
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

        {/* ----------------------------------------
            Graph navigation controls
        ---------------------------------------- */}

        <div className="absolute left-4 top-4 z-10 flex flex-col overflow-hidden rounded-[13px] border border-white/10 bg-[#111827]/95 text-white shadow-[0_4px_18px_rgba(0,0,0,0.4)] backdrop-blur">
          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex size-11 items-center justify-center transition hover:bg-blue-600/30 hover:text-blue-300"
            aria-label={isFullscreen ? "خروج از تمام صفحه" : "تمام صفحه"}
            title={isFullscreen ? "خروج از تمام صفحه" : "تمام صفحه"}
          >
            {isFullscreen ? <Minimize size={19} /> : <Maximize size={19} />}
          </button>

          <span className="mx-2 h-px bg-white/10" />

          {/* Zoom in */}
          <button
            type="button"
            onClick={zoomIn}
            className="flex size-11 items-center justify-center transition hover:bg-blue-600/30 hover:text-blue-300"
            aria-label="بزرگ‌نمایی"
            title="بزرگ‌نمایی"
          >
            <Plus size={21} />
          </button>

          <span className="mx-2 h-px bg-white/10" />

          {/* Zoom out */}
          <button
            type="button"
            onClick={zoomOut}
            className="flex size-11 items-center justify-center transition hover:bg-blue-600/30 hover:text-blue-300"
            aria-label="کوچک‌نمایی"
            title="کوچک‌نمایی"
          >
            <Minus size={21} />
          </button>

          <span className="mx-2 h-px bg-white/10" />

          <span className="mx-2 h-px bg-white/10" />

          {/* Reset camera */}
          <button
            type="button"
            onClick={resetView}
            className="flex size-11 items-center justify-center transition hover:bg-blue-600/30 hover:text-blue-300"
            aria-label="بازنشانی نما"
            title="بازنشانی نما"
          >
            <RotateCcw size={19} />
          </button>
        </div>

        {/* ----------------------------------------
            Graph legend
        ---------------------------------------- */}

        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 rounded-[15px] border border-white/10 bg-[#111827]/90 px-4 py-3 shadow-lg backdrop-blur">
          <span className="flex items-center gap-2 text-[12px] font-bold text-white">
            <span className="size-[11px] rounded-full bg-blue-500 shadow-[0_0_8px_#2563eb]" />
            درس انتخاب‌شده
          </span>

          <span className="flex items-center gap-2 text-[12px] font-bold text-white">
            <span className="h-[3px] w-7 rounded-full bg-blue-500" />
            پیش‌نیاز
          </span>

          <span className="flex items-center gap-2 text-[12px] font-bold text-white">
            <span className="h-[3px] w-7 rounded-full bg-violet-500" />
            هم‌نیاز
          </span>
        </div>
      </div>
    </section>
  );
};

export default CourseGraph;
