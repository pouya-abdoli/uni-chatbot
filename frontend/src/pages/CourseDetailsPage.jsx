import { useNavigate, useParams } from "react-router";
import { BookOpenText } from "lucide-react";

import courseSelectionIllustration from "@/assets/course-selection-illustration.png";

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
    <div dir="rtl" className="h-full overflow-y-auto bg-[#f3f6ff] text-navy">
      <main className="mx-auto w-full max-w-[1500px] space-y-5 px-6 py-6 lg:px-10">
        {/* Page header */}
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
          <p role="alert" className="text-rose-700">
            فهرست درس‌ها دریافت نشد. اجرای سرور را بررسی کنید.
          </p>
        )}

        {/* Empty state */}
        {!code && (
          <section className="flex min-h-[650px] flex-col items-center rounded-3xl border border-blue-100 bg-white px-5 pb-10 pt-5 shadow-sm sm:px-8 lg:pt-7">
            {/* Illustration */}
            <img
              src={courseSelectionIllustration}
              alt="کلاه فارغ‌التحصیلی و نمادهای آموزشی"
              className="w-full max-w-[390px] object-contain -mt-5"
            />

            {/* Heading and description */}
            <div className="mb-5 -mt-10 max-w-3xl text-center">
              <h2 className="text-2xl font-black text-navy sm:text-3xl">
                کدام درس را می‌خواهید ببینید؟
              </h2>

              <p className="mt-3 text-sm leading-8 text-slate-500 sm:text-base">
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

        {/* Course details error */}
        {code && error && (
          <p role="alert" className="text-rose-700">
            اطلاعات درس دریافت نشد. اجرای سرور و کد درس را بررسی کنید.
          </p>
        )}

        {/* Selected course */}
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
