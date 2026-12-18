import { useState, useEffect } from "react";
import { fetchCourses } from "@/services/api";

import { LayoutGrid } from "lucide-react";

import CourseGrid from "@/components/curriculum/CourseGrid";
import SemesterSelector from "@/components/curriculum/SemesterSelector";
import EntryYearSelector from "@/components/curriculum/EntryYearSelector";
import PrerequisiteBanner from "@/components/curriculum/PrerequisiteBanner";

// Main curriculum chart page component
const CurriculumChart = () => {
  // Store courses retrieved from the backend
  const [courses, setCourses] = useState([]);

  // Store the selected semester
  const [semester, setSemester] = useState(1);

  // Handle loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch courses whenever the selected semester changes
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

    // Cancel the request when the semester changes or component unmounts
    return () => controller.abort();
  }, [semester]);

  return (
    <div
      dir="rtl"
      className="flex h-full min-h-0 flex-col overflow-y-auto bg-[#f7f9ff] text-blue-950"
    >
      {/* Main Page Content */}
      <main className="mx-auto w-full max-w-[1500px] flex-1 px-6 py-6 lg:px-10">
        {/* Page Title and Selectors */}
        <section className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          {/* Page Heading */}
          <div className="flex items-center gap-4">
            <LayoutGrid size={46} className="shrink-0 text-blue-600" />

            <div className="min-w-0">
              <h1 className="text-3xl font-black text-blue-950">چارت تحصیلی</h1>
              <p className="mt-2 text-base text-blue-900">
                نمای کلی درس‌ها و واحدهای این نیمسال
              </p>
            </div>
          </div>

          {/* Entry Year and Semester Selectors */}
          <div className="flex flex-wrap items-center gap-4">
            <EntryYearSelector />

            <SemesterSelector
              semester={semester}
              onSemesterChange={setSemester}
            />
          </div>
        </section>

        {/* Prerequisite Information Banner */}
        <PrerequisiteBanner />

        {/* Course Cards */}
        <CourseGrid courses={courses} loading={loading} error={error} />
      </main>
    </div>
  );
};

export default CurriculumChart;
