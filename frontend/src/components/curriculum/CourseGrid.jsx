import CourseCard from "./CourseCard";

const CourseGrid = ({ courses, loading, error }) => {
  return (
    <section className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">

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