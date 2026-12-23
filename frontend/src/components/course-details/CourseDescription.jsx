import { FileText } from "lucide-react";

import Card from "./Card";
import TopicGrid from "./TopicGrid";
import AskAssistantButton from "./AskAssistantButton";

const CourseDescription = ({ course }) => {
  const { outline } = course;

  return (
    <Card icon={FileText} title="شرح درس" className="lg:p-8">
      {outline && (
        <>
          <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-9">
            {outline.summary}
          </p>

          <TopicGrid topics={outline.topics} />

          <h3 className="mb-2 mt-5 text-base font-extrabold text-navy sm:mb-3 sm:mt-7 sm:text-lg">
            در پایان این درس می‌توانید
          </h3>

          <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-9">
            {outline.outcome}
          </p>
        </>
      )}

      <AskAssistantButton courseTitle={course.title} />
    </Card>
  );
};

export default CourseDescription;