import { useNavigate, useParams } from "react-router";
import { BookOpenText } from "lucide-react";

import courseSelectionIllustration from "@/assets/course-selection-illustration.webp";

import { fetchCourseDetails, fetchCourseGraph } from "@/services/api";
import { useAsync } from "@/hooks/useAsync";
import CoursePicker from "@/components/course-details/CoursePicker";
import CourseHero from "@/components/course-details/CourseHero";
import CourseDescription from "@/components/course-details/CourseDescription";
import CoursePath from "@/components/course-details/CoursePath";
import InstructorList from "@/components/course-details/InstructorList";

const suggestions = [
  "برنامه‌سازی پیشرفته",
  "ساختمان‌های داده",
  "هوش مصنوعی و سیستم های خبره",
  "پایگاه‌ داده‌ها",
  "سیستم های عامل",
];

const CourseDetailsPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  const list = useAsync(fetchCourseGraph, "all");

  const {
    data: course,
    loading,
    error,
  } = useAsync(
    (signal) =>
      code ? fetchCourseDetails(code, signal) : Promise.resolve(null),
    code ?? "none",
  );

  const handleSelectCourse = (next) => {
    navigate(`/course-details/${next}`);
  };

  return (
    <div dir="rtl" className="h-full overflow-y-auto text-navy">
      <main className="mx-auto w-full max-w-[1500px] space-y-4 px-3 py-4 sm:space-y-5 sm:px-6 sm:py-6 lg:px-10">
        {/* Page header */}
        <header className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            <BookOpenText className="size-8 shrink-0 text-brand sm:size-11" />

            <div>
              <h1 className="text-xl font-black sm:text-3xl">جزئیات درس</h1>

              <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-sm">
                واحد، پیش‌نیازها، اساتید و جایگاه درس در چارت
              </p>
            </div>
          </div>

          {/* Compact search after course selection */}
          {code && (
            <CoursePicker
              courses={list.data?.nodes ?? []}
              onSelect={handleSelectCourse}
            />
          )}
        </header>

        {/* Course list error */}
        {list.error && (
          <p role="alert" className="text-sm text-rose-700">
            فهرست درس‌ها دریافت نشد. اجرای سرور را بررسی کنید.
          </p>
        )}

        {/* Empty state */}
        {!code && (
          <section className="flex min-h-[420px] flex-col items-center rounded-2xl border border-blue-100 bg-white px-4 pb-6 pt-3 shadow-sm sm:min-h-[550px] sm:rounded-3xl sm:px-8 sm:pb-10 lg:min-h-[650px]">
            {/* Illustration */}
            <img
              src={courseSelectionIllustration}
              alt="کلاه فارغ‌التحصیلی و نمادهای آموزشی"
              className="-mt-2 w-full max-w-[240px] object-contain sm:max-w-[390px]"
            />

            {/* Heading and description */}
            <div className="-mt-3 mb-4 max-w-3xl text-center sm:-mt-10 sm:mb-5">
              <h2 className="text-lg font-black text-navy sm:text-3xl">
                کدام درس را می‌خواهید ببینید؟
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-500 sm:mt-3 sm:text-base sm:leading-8">
                نام یا کد درس را جست‌وجو کنید یا یکی از درس‌های زیر را انتخاب
                کنید.
              </p>
            </div>

            {/* Search and suggested courses */}
            <CoursePicker
              courses={list.data?.nodes ?? []}
              onSelect={handleSelectCourse}
              large
              suggestions={suggestions}
            />
          </section>
        )}

        {/* Loading state */}
        {code && loading && (
          <p role="status" className="py-8 text-center text-slate-500">
            در حال دریافت اطلاعات درس…
          </p>
        )}

        {/* Error state */}
        {code && error && (
          <p role="alert" className="text-sm text-rose-700">
            اطلاعات درس دریافت نشد. اجرای سرور و کد درس را بررسی کنید.
          </p>
        )}

        {/* Selected course */}
        {course && (
          <>
            <CourseHero course={course} />

            <div className="grid min-w-0 items-start gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
              {/* Course description */}
              <div className="order-2 min-w-0 xl:order-1">
                <CourseDescription course={course} />
              </div>

              {/* Course path and instructors */}
              <aside className="order-1 grid min-w-0 gap-4 sm:gap-5 md:grid-cols-2 xl:order-2 xl:grid-cols-1">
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
