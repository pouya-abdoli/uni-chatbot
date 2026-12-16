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
          <p className="leading-9 text-slate-600">{outline.summary}</p>
          <TopicGrid topics={outline.topics} />
          <h3 className="mt-7 mb-3 text-lg font-extrabold text-navy">
            در پایان این درس می‌توانید
          </h3>
          <p className="leading-9 text-slate-600">{outline.outcome}</p>
        </>
      )}

      <AskAssistantButton courseTitle={course.title} />
    </Card>
  );
};

export default CourseDescription;
