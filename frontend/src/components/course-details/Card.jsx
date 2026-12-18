const Card = ({ icon: Icon, title, className = "", children }) => (
  <section
    className={`rounded-3xl border border-blue-100 bg-white p-6 shadow-sm ${className}`}
  >
    <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-navy">
      <Icon className="size-7 text-brand" />
      {title}
    </h2>
    {children}
  </section>
);

export default Card;
