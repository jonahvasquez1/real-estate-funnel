const stats = [
  { value: "10+", label: "Years in NYC Real Estate" },
  { value: "200+", label: "Properties Sold" },
  { value: "18", label: "Avg. Days on Market" },
  { value: "$850M+", label: "Total Sales Volume" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-blue mb-2">
              {stat.value}
            </p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
