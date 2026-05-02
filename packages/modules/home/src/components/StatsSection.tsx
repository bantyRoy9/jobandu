export const Stats = () => {
  const stats = [
    { num: "500+", label: "Successful Placements" },
    { num: "200+", label: "Partner Companies" },
    { num: "15+", label: "Years in Business" },
    { num: "98%", label: "Client Satisfaction" },
  ];

  return (
    <section className="bg-hero-gradient text-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="text-primary text-xs uppercase tracking-widest mb-3">
          Our Numbers
        </p>

        <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-12">
          Trusted by Hundreds of Workers & Employers
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold text-primary">{s.num}</p>
              <p className="text-white/60 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};