import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ForceGraph3D from "react-force-graph-3d";
import * as THREE from "three";

import {
  createCourseNode,
  updateCourseNodeAppearance,
  setLabelViewport,
  updateLabelScales,
} from "./CourseNode";

import GraphControls from "./components/GraphControls";
import GraphLegend from "./components/GraphLegend";

import useGraphCamera from "./hooks/useGraphCamera";
import useGraphDimensions from "./hooks/useGraphDimensions";
import useGraphFullscreen from "./hooks/useGraphFullscreen";

import { GRAPH_PANEL_HEIGHT } from "./graphLayout";
import { getId, getRelationColor } from "./utils/graphUtils";

const DIMMED_LINK_COLOR = "rgba(120, 150, 200, 0.10)";

const getCode = (node) => String(node.code ?? node.id);

export default function CourseGraph({
  graphData,
  selectedCourseCode,
  onSelectCourse,
  onClearSelection,
}) {
  const graphRef = useRef(null);
  const panelRef = useRef(null);
  const containerRef = useRef(null);
  const nodeObjectsRef = useRef(new Map());
  const appearanceRef = useRef(() => ({}));

  const [showAllCourses, setShowAllCourses] = useState(false);
  const [hoveredCode, setHoveredCode] = useState(null);

  const dimensions = useGraphDimensions(containerRef);
  const { isFullscreen, toggleFullscreen } = useGraphFullscreen(panelRef);

  const selected =
    selectedCourseCode == null ? null : String(selectedCourseCode);

  const clearSelection = useCallback(() => {
    if (onClearSelection) onClearSelection();
    else onSelectCourse?.(null);
  }, [onClearSelection, onSelectCourse]);

  /* ----------------------------- Visible data ----------------------------- */

  const visibleGraphData = useMemo(() => {
    const visibleLinks = graphData.links.filter((link) => {
      if (!selected || showAllCourses) return true;
      return getId(link.source) === selected || getId(link.target) === selected;
    });

    const visibleIds = new Set();
    if (selected) visibleIds.add(selected);

    visibleLinks.forEach((link) => {
      visibleIds.add(getId(link.source));
      visibleIds.add(getId(link.target));
    });

    return {
      nodes: graphData.nodes
        .filter((node) =>
          !selected || showAllCourses ? true : visibleIds.has(getCode(node)),
        )
        .map((node) => ({ ...node })),

      links: visibleLinks.map((link) => ({
        ...link,
        source: getId(link.source),
        target: getId(link.target),
      })),
    };
  }, [graphData, selected, showAllCourses]);

  const { zoomIn, zoomOut, resetView, handleEngineStop } = useGraphCamera({
    graphRef,
    graphData: visibleGraphData,
    selectedCourseCode,
  });

  /* ------------------------------ Relations ------------------------------- */

  // Relationship of every course that is directly linked to the selection.
  const relationTypesByCode = useMemo(() => {
    const relations = new Map();
    if (!selected) return relations;

    for (const link of visibleGraphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);

      if (source !== selected && target !== selected) continue;

      const related = source === selected ? target : source;

      if (!relations.has(related) || link.type === "coreq") {
        relations.set(related, link.type);
      }
    }

    return relations;
  }, [visibleGraphData.links, selected]);

  // Neighbours of every course, used for hover focus.
  const neighborsByCode = useMemo(() => {
    const map = new Map();

    for (const link of visibleGraphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);

      if (!map.has(source)) map.set(source, new Set());
      if (!map.has(target)) map.set(target, new Set());

      map.get(source).add(target);
      map.get(target).add(source);
    }

    return map;
  }, [visibleGraphData.links]);

  /* ------------------------------ Appearance ------------------------------ */

  // Hovering a course (when nothing is selected) spotlights it and its neighbours.
  const getAppearance = useCallback(
    (code) => {
      const isSelected = code === selected;
      const isHovered = code === hoveredCode;

      let dimmed = false;

      if (hoveredCode && !selected) {
        const focus = neighborsByCode.get(hoveredCode);
        dimmed = !isHovered && !focus?.has(code);
      }

      return {
        selected: isSelected,
        relationType: relationTypesByCode.get(code),
        hovered: isHovered && !isSelected,
        dimmed,
      };
    },
    [selected, hoveredCode, neighborsByCode, relationTypesByCode],
  );

  appearanceRef.current = getAppearance;

  // Stable, so selecting or hovering never rebuilds every 3D object.
  const createNodeObject = useCallback((node) => {
    const object = createCourseNode(node);
    nodeObjectsRef.current.set(String(node.id), object);
    updateCourseNodeAppearance(object, appearanceRef.current(getCode(node)));
    return object;
  }, []);

  useEffect(() => {
    // Labels keep a fixed pixel size, so they need the canvas height and camera FOV.
    setLabelViewport(dimensions.height, graphRef.current?.camera?.().fov ?? 50);

    for (const node of visibleGraphData.nodes) {
      const object = nodeObjectsRef.current.get(String(node.id));
      if (!object) continue;
      updateCourseNodeAppearance(object, getAppearance(getCode(node)));
    }
  }, [visibleGraphData, getAppearance, dimensions.height]);

  // Keep label size/fade in sync with the camera distance on every frame.
  useEffect(() => {
    let frame;

    const tick = () => {
      const camera = graphRef.current?.camera?.();

      if (camera) updateLabelScales(camera, nodeObjectsRef.current.values());

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  /* ------------------------------ Physics/scene --------------------------- */

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) return;

    graph.d3Force("charge")?.strength(-100);
    graph.d3Force("link")?.distance(100);
    graph.d3ReheatSimulation();
  }, [visibleGraphData]);

  // A faint starfield gives the empty space depth.
  useEffect(() => {
    const scene = graphRef.current?.scene?.();
    if (!scene) return;

    const count = 700;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const radius = 1200 + Math.random() * 2400;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: "#9db8e8",
      size: 2.4,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    return () => {
      scene.remove(stars);
      geometry.dispose();
      material.dispose();
    };
  }, []);

  // Escape clears the current selection.
  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") clearSelection();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, clearSelection]);

  /* -------------------------------- Links --------------------------------- */

  const isHighlightedLink = useCallback(
    (link) => {
      const source = getId(link.source);
      const target = getId(link.target);
      const focus = selected || hoveredCode;

      return Boolean(focus) && (source === focus || target === focus);
    },
    [selected, hoveredCode],
  );

  const linkColor = useCallback(
    (link) => {
      const highlighted = isHighlightedLink(link);

      if (!highlighted && (selected || hoveredCode)) return DIMMED_LINK_COLOR;

      return getRelationColor(link.type, highlighted);
    },
    [isHighlightedLink, selected, hoveredCode],
  );

  const handleNodeHover = useCallback((node) => {
    setHoveredCode(node ? getCode(node) : null);
    if (containerRef.current) {
      containerRef.current.style.cursor = node ? "pointer" : "default";
    }
  }, []);

  /* --------------------------------- UI ----------------------------------- */

  return (
    <section
      ref={panelRef}
      className="course-graph-panel relative min-h-0 min-w-0 overflow-hidden rounded-[24px] border border-[#263653] shadow-[0_12px_50px_rgba(2,8,23,0.3)]"
      style={{ height: GRAPH_PANEL_HEIGHT, background: "#050b1b" }}
    >
      <style>{`
        .course-graph-panel:fullscreen {
          width: 100vw;
          height: 100vh;
          border-radius: 0;
        }

        .course-graph-panel:fullscreen .graph-canvas {
          height: 100vh !important;
        }

        .graph-canvas {
          background-color: #050b1b;
          background-image:
            radial-gradient(ellipse at 50% 45%, rgba(30, 64, 175, 0.2), transparent 65%),
            radial-gradient(ellipse at 85% 10%, rgba(52, 211, 153, 0.05), transparent 45%),
            linear-gradient(rgba(96, 165, 250, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(96, 165, 250, 0.03) 1px, transparent 1px);
          background-size: auto, auto, 42px 42px, 42px 42px;
        }

        .graph-glass {
          background: rgba(8, 18, 40, 0.72);
          border: 1px solid rgba(96, 165, 250, 0.22);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 8px 30px rgba(2, 8, 23, 0.45);
        }

        .graph-tooltip {
          padding: 8px 14px;
          border-radius: 12px;
          font-family: Vazirmatn, sans-serif;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.5;
          color: #f1f5ff;
          background: rgba(8, 18, 40, 0.92);
          border: 1px solid rgba(96, 165, 250, 0.45);
          box-shadow: 0 8px 30px rgba(2, 8, 23, 0.55);
          white-space: nowrap;
        }

        .scene-tooltip {
          transform: translateY(-34px);
        }
      `}</style>

      <div
        ref={containerRef}
        className="graph-canvas relative w-full"
        style={{ height: GRAPH_PANEL_HEIGHT }}
      >
        <ForceGraph3D
          ref={graphRef}
          graphData={visibleGraphData}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="#050b1b"
          // Nodes
          nodeId="id"
          nodeLabel={(node) =>
            `<div class="graph-tooltip" dir="rtl">${node.title}</div>`
          }
          nodeVal={(node) => (getCode(node) === selected ? 5 : 2.5)}
          nodeThreeObject={createNodeObject}
          // Links
          linkColor={linkColor}
          linkOpacity={0.85}
          linkWidth={(link) => (isHighlightedLink(link) ? 2.5 : 0.7)}
          linkCurvature={0.08}
          linkDirectionalArrowLength={(link) =>
            link.type === "prereq" ? (isHighlightedLink(link) ? 6 : 3.5) : 0
          }
          linkDirectionalArrowColor={linkColor}
          linkDirectionalArrowRelPos={0.94}
          linkDirectionalArrowResolution={10}
          linkDirectionalParticles={(link) => (isHighlightedLink(link) ? 3 : 0)}
          linkDirectionalParticleWidth={2}
          linkDirectionalParticleSpeed={0.005}
          linkDirectionalParticleColor={linkColor}
          // Simulation
          cooldownTicks={220}
          warmupTicks={50}
          d3AlphaDecay={0.025}
          d3VelocityDecay={0.3}
          // Interaction
          showNavInfo={false}
          onNodeHover={handleNodeHover}
          onNodeClick={(node) => onSelectCourse(getCode(node))}
          onBackgroundClick={() => selected && clearSelection()}
          onEngineStop={handleEngineStop}
          enableNodeDrag
          enableNavigationControls
        />

        {/* Hint */}
        {!selected && (
          <p
            dir="rtl"
            className="graph-glass pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-xs text-[#9fb3d9]"
          >
            روی یک درس کلیک کنید تا پیش‌نیازها و هم‌نیازهایش را ببینید
          </p>
        )}

        <GraphControls
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onReset={resetView}
          showAllCourses={showAllCourses}
          onToggleAllCourses={() => setShowAllCourses((prev) => !prev)}
        />

        <GraphLegend />
      </div>
    </section>
  );
}
