import { useEffect, useMemo, useState } from "react";
import { GitFork } from "lucide-react";
import { fetchCourseGraph } from "@/services/api";
import prerequisitesIllustration from "@/assets/prerequisites-illustration.png";
import CourseGraph from "@/components/course-graph/CourseGraph";
import CourseGraphControls from "@/components/course-graph/CourseGraphControls";
import CourseDetails from "@/components/course-graph/CourseDetails";

const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

const PrerequisiteAnalysis = () => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [selectedCourseCode, setSelectedCourseCode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadGraph = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCourseGraph(controller.signal);
        const nodes = Array.isArray(data.nodes) ? data.nodes : [];
        const links = Array.isArray(data.links) ? data.links : [];

        setGraphData({ nodes, links });
      } catch (requestError) {
        if (!controller.signal.aborted) setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadGraph();
    return () => controller.abort();
  }, []);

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

  const selectedCourse = coursesByCode.get(String(selectedCourseCode));

  const { prerequisites, corequisites, dependentCourses } = useMemo(() => {
    const prerequisiteCodes = new Set();
    const corequisiteCodes = new Set();
    const dependentCodes = new Set();

    for (const link of graphData.links) {
      const source = getId(link.source);
      const target = getId(link.target);

      // Prerequisite arrows point from the required course to the selected course.
      if (link.type === "prereq" && target === String(selectedCourseCode)) {
        prerequisiteCodes.add(source);
      }

      // Find courses that depend on the selected course.
      if (link.type === "prereq" && source === String(selectedCourseCode)) {
        dependentCodes.add(target);
      }

      // Co-requisites are mutual, so either edge direction is accepted.
      if (
        link.type === "coreq" &&
        (source === String(selectedCourseCode) ||
          target === String(selectedCourseCode))
      ) {
        corequisiteCodes.add(
          source === String(selectedCourseCode) ? target : source,
        );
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

  return (
    <div
      dir="rtl"
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[#f4f6ff] text-[#142b59] lg:overflow-hidden"
    >
      <main className="mx-auto flex w-full max-w-[1700px] min-h-0 flex-1 flex-col px-5 py-7 sm:px-7 lg:px-9">
        {/* Heading on the right, search on the left — matching the reference layout. */}
        <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-[66px] shrink-0 items-center justify-center rounded-[20px] border border-blue-100 bg-white/80 text-blue-600 shadow-[0_6px_18px_rgba(37,99,235,0.08)]">
              <GitFork size={37} strokeWidth={2.1} />
            </div>
            <div className="min-w-0">
              <h1 className="text-[25px] font-black leading-tight text-[#10285a] sm:text-[30px]">
                بررسی پیش‌نیاز و هم‌نیاز
              </h1>
              <p className="mt-2 text-sm leading-7 text-[#52658d] sm:text-[15px]">
                مشاهده پیش‌نیازها و هم‌نیازهای هر درس به‌صورت گرافیکی و تعاملی
              </p>
            </div>
          </div>

          {!loading && !error && (
            <div className="flex items-center gap-3">
              <CourseGraphControls
                courses={graphData.nodes}
                selectedCourseCode={selectedCourseCode}
                onSelectCourse={setSelectedCourseCode}
              />
            </div>
          )}
        </header>

        {loading && (
          <div className="rounded-[24px] border border-[#e5ebfa] bg-white px-6 py-24 text-center text-sm font-medium text-[#687a9e] shadow-[0_5px_18px_rgba(37,99,235,0.06)]">
            در حال دریافت اطلاعات درس‌ها...
          </div>
        )}

        {error && (
          <div className="rounded-[24px] border border-rose-200 bg-white px-6 py-10 text-center text-sm leading-7 text-rose-600 shadow-[0_5px_18px_rgba(37,99,235,0.06)]">
            دریافت اطلاعات نمودار با خطا مواجه شد: {error}
            <p className="mt-2 text-xs text-rose-400">
              مطمئن شوید بک‌اند اجرا است و مسیر ‎/course-graph‎ در دسترس است.
            </p>
          </div>
        )}

        {!loading && !error && graphData.nodes.length === 0 && (
          <div className="rounded-[24px] border border-[#e5ebfa] bg-white px-6 py-24 text-center text-sm text-[#687a9e] shadow-[0_5px_18px_rgba(37,99,235,0.06)]">
            هیچ درسی برای نمایش پیدا نشد.
          </div>
        )}

        {!loading && !error && graphData.nodes.length > 0 && (
          <section className="grid min-h-0 flex-1 grid-cols-1 gap-4 xl:grid-cols-[minmax(360px,0.94fr)_minmax(0,1.66fr)]">
            {/* In RTL grid, the first column is on the right: course details. */}
            {selectedCourse ? (
              <CourseDetails
                course={selectedCourse}
                prerequisites={prerequisites}
                corequisites={corequisites}
                dependentCourses={dependentCourses}
                onSelectCourse={setSelectedCourseCode}
              />
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[24px] border border-[#e5ebfa] bg-white shadow-[0_5px_18px_rgba(37,99,235,0.06)]">
                <img
                  src={prerequisitesIllustration}
                  alt="بررسی پیش‌نیازها و هم‌نیازهای دروس"
                  className="mb-5 w-full max-w-[340px] object-contain"
                />

                <p className="text-sm font-medium leading-7 text-[#687a9e]">
                  برای مشاهده اطلاعات، یک درس را از نمودار انتخاب کنید.
                </p>
              </div>
            )}

            {/* Keep the existing interactive 3D force graph in the large left panel. */}
            <CourseGraph
              graphData={graphData}
              selectedCourseCode={selectedCourseCode}
              onSelectCourse={setSelectedCourseCode}
            />
          </section>
        )}
      </main>
    </div>
  );
};

export default PrerequisiteAnalysis;
