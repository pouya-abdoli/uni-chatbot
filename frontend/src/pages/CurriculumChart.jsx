import { useState, useEffect } from "react";
import { fetchCourses } from "@/services/api";

import { LayoutGrid } from "lucide-react";

import CourseGrid from "@/components/curriculum/CourseGrid";
import SemesterSelector from "@/components/curriculum/SemesterSelector";
import EntryYearSelector from "@/components/curriculum/EntryYearSelector";
import PrerequisiteBanner from "@/components/curriculum/PrerequisiteBanner";

const CurriculumChart = () => {
  const [courses, setCourses] = useState([]);
  const [semester, setSemester] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadCourses = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchCourses(semester, controller.signal);
        setCourses(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadCourses();

    return () => controller.abort();
  }, [semester]);

  return (
    <div
      dir="rtl"
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[#f7f9ff] text-blue-950"
    >
      <main className="mx-auto w-full max-w-[1500px] flex-1 px-3 py-4 sm:px-5 sm:py-5 lg:px-10 lg:py-6">

        {/* Page Title and Selectors */}
        <section className="flex flex-col gap-4 sm:gap-5 xl:flex-row xl:items-center xl:justify-between">

          {/* Page Heading */}
          <div className="flex items-center gap-3 sm:gap-4">
            <LayoutGrid
              size={32}
              className="shrink-0 text-blue-600 sm:h-10 sm:w-10 lg:h-[46px] lg:w-[46px]"
            />

            <div className="min-w-0">
              <h1 className="text-2xl font-black text-blue-950 sm:text-3xl">
                چارت تحصیلی
              </h1>

              <p className="mt-1 text-xs text-blue-900 sm:mt-2 sm:text-sm">
                نمای کلی درس‌ها و واحدهای این نیمسال
              </p>
            </div>
          </div>

          {/* Selectors */}
          <div className="flex items-center gap-2 sm:gap-4">
            <EntryYearSelector />

            <SemesterSelector
              semester={semester}
              onSemesterChange={setSemester}
            />
          </div>
        </section>

        <PrerequisiteBanner />

        <CourseGrid
          courses={courses}
          loading={loading}
          error={error}
        />

      </main>
    </div>
  );
};

export default CurriculumChart;