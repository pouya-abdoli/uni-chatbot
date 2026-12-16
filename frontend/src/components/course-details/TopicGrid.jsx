const TopicGrid = ({ topics }) => (
  <>
    <h3 className="mt-7 mb-4 text-lg font-extrabold text-navy">سرفصل‌ها</h3>
    <ul className="grid gap-4 md:grid-cols-2">
      {topics.map((topic) => (
        <li key={topic.title} className="rounded-2xl bg-[#f5f8ff] px-5 py-3.5">
          <h4 className="font-bold text-navy">{topic.title}</h4>
          <p className="mt-1 text-sm leading-6 text-slate-600">{topic.text}</p>
        </li>
      ))}
    </ul>
  </>
);

export default TopicGrid;
