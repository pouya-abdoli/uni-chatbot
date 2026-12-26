import { useEffect, useMemo, useRef, useState } from "react";
import { GitFork } from "lucide-react";

import { fetchCourseGraph } from "@/services/api";

import prerequisitesIllustration from "@/assets/prerequisites-illustration.webp";

import CourseGraph from "@/components/course-graph/CourseGraph";
import CourseGraphControls from "@/components/course-graph/CourseGraphControls";
import CourseDetails from "@/components/course-graph/CourseDetails";

// Get the ID from either a node object or a primitive ID.
const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

const PrerequisiteAnalysis = () => {
  const [graphData, setGraphData] = useState({
    nodes: [],
    links: [],
  });

  const [selectedCourseCode, setSelectedCourseCode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const detailsRef = useRef(null);

  // Fetch graph data
  useEffect(() => {
    const controller = new AbortController();

    const loadGraph = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCourseGraph(controller.signal);

        setGraphData({
          nodes: Array.isArray(data.nodes) ? data.nodes : [],
          links: Array.isArray(data.links) ? data.links : [],
        });
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadGraph();

    return () => controller.abort();
  }, []);

  // Create a lookup map for courses
  const coursesByCode = useMemo(
    () =>
      new Map(
        graphData.nodes.map((course) => [
          String(course.code ?? course.id),
          course,
        ]),
      ),
    [graphData.nodes],
  );

  // Get the currently selected course
  const selectedCourse =
    selectedCourseCode == null
      ? null
      : coursesByCode.get(String(selectedCourseCode));

  // Calculate course relationships
  const { prerequisites, corequisites, dependentCourses } = useMemo(() => {
    const prerequisiteCodes = new Set();
    const corequisiteCodes = new Set();
    const dependentCodes = new Set();

    const selected = String(selectedCourseCode);

    for (const link of graphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);

      // Prerequisites
      if (link.type === "prereq" && target === selected) {
        prerequisiteCodes.add(source);
      }

      // Dependent courses
      if (link.type === "prereq" && source === selected) {
        dependentCodes.add(target);
      }

      // Corequisites
      if (
        link.type === "coreq" &&
        (source === selected || target === selected)
      ) {
        corequisiteCodes.add(source === selected ? target : source);
      }
    }

    return {
      prerequisites: [...prerequisiteCodes]
        .map((code) => coursesByCode.get(code))
        .filter(Boolean),

      corequisites: [...corequisiteCodes]
        .map((code) => coursesByCode.get(code))
        .filter(Boolean),

      dependentCourses: [...dependentCodes]
        .map((code) => coursesByCode.get(code))
        .filter(Boolean),
    };
  }, [coursesByCode, graphData.links, selectedCourseCode]);

  // Select a course
  const handleSelectCourse = (code) => {
    setSelectedCourseCode(code);

    // Scroll to details on mobile and tablet
    if (code != null && window.innerWidth < 1280) {
      requestAnimationFrame(() => {
        detailsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <div
      dir="rtl"
      className="
        flex h-full min-h-0 flex-col
        overflow-y-auto text-[#142b59]
        xl:overflow-hidden
      "
    >
      <main
        className="
          mx-auto flex w-full max-w-[1700px] flex-1 flex-col
          px-3 py-4
          sm:px-6 sm:py-6
          lg:px-9
          xl:min-h-0
        "
      >
        {/* Header */}
        <header
          className="
            mb-4 flex shrink-0 flex-col gap-4
            sm:mb-6
            lg:flex-row lg:items-center lg:justify-between
          "
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <GitFork
              className="size-8 shrink-0 text-blue-600 sm:size-11"
              strokeWidth={2.1}
            />

            <div className="min-w-0">
              <h1
                className="
                  text-xl font-black leading-tight text-[#10285a]
                  sm:text-2xl lg:text-3xl
                "
              >
                بررسی پیش‌نیاز و هم‌نیاز
              </h1>

              <p className="mt-1 text-xs leading-6 text-[#52658d] sm:text-sm">
                مشاهده پیش‌نیازها و هم‌نیازهای هر درس به‌صورت گرافیکی و تعاملی
              </p>
            </div>
          </div>

          {/* Course search */}
          {!loading && !error && (
            <CourseGraphControls
              courses={graphData.nodes}
              selectedCourseCode={selectedCourseCode}
              onSelectCourse={handleSelectCourse}
            />
          )}
        </header>

        {/* Loading state */}
        {loading && (
          <div
            className="
              rounded-2xl border border-blue-100
              bg-white px-4 py-16
              text-center text-sm text-slate-500
            "
          >
            در حال دریافت اطلاعات درس‌ها...
          </div>
        )}

        {/* Error state */}
        {error && (
          <div
            className="
              rounded-2xl border border-rose-200
              bg-white px-4 py-8
              text-center text-sm text-rose-600
            "
          >
            دریافت اطلاعات نمودار با خطا مواجه شد: {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && graphData.nodes.length === 0 && (
          <div
            className="
              rounded-2xl border border-blue-100
              bg-white px-4 py-16
              text-center text-sm text-slate-500
            "
          >
            هیچ درسی برای نمایش پیدا نشد.
          </div>
        )}

        {/* Course details and graph */}
        {!loading && !error && graphData.nodes.length > 0 && (
          <section
            className="
              flex flex-col gap-4
              xl:grid xl:min-h-0 xl:flex-1
              xl:grid-cols-[minmax(320px,0.94fr)_minmax(0,1.66fr)]
            "
          >
            {/* 1. Course details */}
            <div
              ref={detailsRef}
              className="
                order-1 min-w-0 scroll-mt-4
                xl:min-h-0
              "
            >
              {selectedCourse ? (
                <CourseDetails
                  course={selectedCourse}
                  prerequisites={prerequisites}
                  corequisites={corequisites}
                  dependentCourses={dependentCourses}
                  onSelectCourse={handleSelectCourse}
                />
              ) : (
                <div
                  className="
                    flex flex-col items-center justify-center
                    rounded-2xl border border-blue-100
                    bg-white p-4 text-center shadow-sm
                    sm:p-6
                    xl:h-full xl:rounded-[24px]
                  "
                >
                  <img
                    src={prerequisitesIllustration}
                    alt="بررسی پیش‌نیازها و هم‌نیازهای دروس"
                    className="
                      mb-3 w-full max-w-[160px] object-contain
                      sm:max-w-[220px]
                      xl:max-w-[340px]
                    "
                  />

                  <p className="text-xs leading-6 text-slate-500 sm:text-sm">
                    برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.
                  </p>
                </div>
              )}
            </div>

            {/* 2. Course graph */}
            <div
              className="
                order-2 h-[420px] min-h-0 min-w-0
                sm:h-[500px]
                xl:h-full
              "
            >
              <CourseGraph
                graphData={graphData}
                selectedCourseCode={selectedCourseCode}
                onSelectCourse={handleSelectCourse}
                onClearSelection={() => setSelectedCourseCode(null)}
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default PrerequisiteAnalysis;
