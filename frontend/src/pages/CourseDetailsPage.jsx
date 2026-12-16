import { useNavigate, useParams } from "react-router";
import { BookOpenText } from "lucide-react";

import { fetchCourseDetails, fetchCourseGraph } from "@/services/api";
import { useAsync } from "@/hooks/useAsync";
import CoursePicker from "@/components/course-details/CoursePicker";
import CourseHero from "@/components/course-details/CourseHero";
import CourseDescription from "@/components/course-details/CourseDescription";
import CoursePath from "@/components/course-details/CoursePath";
import InstructorList from "@/components/course-details/InstructorList";

const CourseDetailsPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  // The graph endpoint already returns every course, so it fills the picker.
  const list = useAsync(fetchCourseGraph, "all");

  // Nothing is requested until a course is chosen.
  const {
    data: course,
    loading,
    error,
  } = useAsync(
    (signal) =>
      code ? fetchCourseDetails(code, signal) : Promise.resolve(null),
    code ?? "none",
  );

  return (
    <div dir="rtl" className="h-full overflow-y-auto bg-[#f3f6ff] text-navy">
      <main className="mx-auto w-full max-w-[1500px] space-y-5 px-6 py-6 lg:px-10">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-3xl border border-blue-100 bg-white p-4">
              <BookOpenText className="size-9 text-brand" />
            </div>
            <div>
              <h1 className="text-3xl font-black">جزئیات درس</h1>
              <p className="mt-2 text-slate-500">
                واحد، پیش‌نیازها، اساتید و جایگاه درس در چارت
              </p>
            </div>
          </div>

          <CoursePicker
            courses={list.data?.nodes ?? []}
            selectedTitle={course?.title ?? ""}
            onSelect={(next) => navigate(`/course-details/${next}`)}
          />
        </header>

        {list.error && (
          <p role="alert" className="text-rose-700">
            فهرست درس‌ها دریافت نشد. اجرای سرور را بررسی کنید.
          </p>
        )}

        {!code && (
          <p className="rounded-3xl border border-blue-100 bg-white p-10 text-center text-slate-500">
            یک درس را انتخاب کنید تا جزئیات آن نمایش داده شود.
          </p>
        )}

        {code && loading && <p role="status">در حال دریافت اطلاعات درس…</p>}

        {error && (
          <p role="alert" className="text-rose-700">
            اطلاعات درس دریافت نشد. اجرای سرور و کد درس را بررسی کنید.
          </p>
        )}

        {course && (
          <>
            <CourseHero course={course} />
            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
              <CourseDescription course={course} />
              <aside className="space-y-5">
                <CoursePath
                  prerequisites={course.prerequisites}
                  requiredBy={course.required_by}
                  corequisites={course.corequisites}
                />
                <InstructorList instructors={course.instructors} />
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default CourseDetailsPage;
