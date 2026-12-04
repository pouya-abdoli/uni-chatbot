// TODO add lg:grid-cols-3 for large screens

import CourseCard from "./CourseCard";

const CourseGrid = ({ courses, loading, error }) => {
  return (
    <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
      {loading && (
        <p className="col-span-full py-10 text-center text-blue-600">
          در حال دریافت اطلاعات...
        </p>
      )}

      {error && (
        <p className="col-span-full py-10 text-center text-red-600">
          خطا در دریافت اطلاعات: {error}
        </p>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="col-span-full py-10 text-center text-blue-900">
          درسی برای این ترم یافت نشد.
        </p>
      )}

      {!loading &&
        !error &&
        courses.map((course) => (
          <CourseCard key={course.code} course={course} />
        ))}
    </section>
  );
};

export default CourseGrid;
