const TopicGrid = ({ topics = [] }) => (
  <>
    <h3 className="mb-3 mt-5 text-base font-extrabold text-navy sm:mb-4 sm:mt-7 sm:text-lg">
      سرفصل‌ها
    </h3>

    <ul className="grid grid-cols-1 gap-2.5 sm:gap-4 md:grid-cols-2">
      {topics.map((topic) => (
        <li
          key={topic.title}
          className="rounded-xl bg-[#f5f8ff] px-3 py-2.5 sm:rounded-2xl sm:px-5 sm:py-3.5"
        >
          <h4 className="text-sm font-bold text-navy sm:text-base">
            {topic.title}
          </h4>

          <p className="mt-1 text-xs leading-6 text-slate-600 sm:text-sm">
            {topic.text}
          </p>
        </li>
      ))}
    </ul>
  </>
);

export default TopicGrid;