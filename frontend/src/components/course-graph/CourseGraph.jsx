import { useCallback, useEffect, useMemo, useRef } from "react";
import ForceGraph3D from "react-force-graph-3d";
import { createCourseNode, updateCourseNodeAppearance } from "./CourseNode";
import GraphControls from "./components/GraphControls";
import GraphLegend from "./components/GraphLegend";
import useGraphCamera from "./hooks/useGraphCamera";
import useGraphDimensions from "./hooks/useGraphDimensions";
import useGraphFullscreen from "./hooks/useGraphFullscreen";
import { GRAPH_PANEL_HEIGHT } from "./graphLayout";
import { getId, getRelationColor } from "./utils/graphUtils";

export default function CourseGraph({
  graphData,
  selectedCourseCode,
  onSelectCourse,
}) {
  const graphRef = useRef(null);
  const panelRef = useRef(null);
  const containerRef = useRef(null);
  const nodeObjectsRef = useRef(new Map());

  const dimensions = useGraphDimensions(containerRef);
  const { isFullscreen, toggleFullscreen } = useGraphFullscreen(panelRef);
  const { zoomIn, zoomOut, resetView, handleEngineStop } = useGraphCamera({
    graphRef,
    graphData,
    selectedCourseCode,
  });

  const relationTypesByCode = useMemo(() => {
    const relations = new Map();
    if (!selectedCourseCode) return relations;
    for (const link of graphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);
      if (
        source !== String(selectedCourseCode) &&
        target !== String(selectedCourseCode)
      )
        continue;
      const related = source === String(selectedCourseCode) ? target : source;
      if (!relations.has(related) || link.type === "coreq")
        relations.set(related, link.type);
    }
    return relations;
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

  return (
    <section
      ref={panelRef}
      className="course-graph-panel relative min-h-0 min-w-0 overflow-hidden rounded-[22px] border border-[#e5eafb] bg-white shadow-[0_6px_20px_rgba(37,99,235,0.07)]"
      style={{ height: GRAPH_PANEL_HEIGHT }}
    >
      <style>{`.course-graph-panel:fullscreen{width:100vw;height:100vh;border-radius:0}.course-graph-panel:fullscreen .graph-canvas{height:100vh!important}`}</style>
      <div
        ref={containerRef}
        className="graph-canvas relative w-full bg-[#030712]"
        style={{ height: GRAPH_PANEL_HEIGHT }}
      >
        <ForceGraph3D
          ref={graphRef}
          graphData={graphData}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="#030712"
          showNavInfo={false}
          nodeId="id"
          nodeLabel={(node) => node.title}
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
        <GraphControls
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onReset={resetView}
        />
        <GraphLegend />
      </div>
    </section>
  );
}
