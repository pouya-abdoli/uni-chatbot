const Card = ({ icon: Icon, title, className = "", children }) => (
  <section
    className={`min-w-0 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 ${className}`}
  >
    <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold text-navy sm:mb-4 sm:text-xl">
      <Icon className="size-5 shrink-0 text-brand sm:size-7" />
      {title}
    </h2>

    {children}
  </section>
);

export default Card;