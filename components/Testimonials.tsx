const testimonials = [
  {
    quote:
      "Jonah sold our Upper West Side condo in just 12 days — $80K over asking. His market knowledge is unmatched.",
    name: "Sarah & Michael T.",
    detail: "Upper West Side, Manhattan",
  },
  {
    quote:
      "We were nervous about selling in this market, but Jonah made the entire process seamless. He got us top dollar for our Brooklyn townhouse.",
    name: "David R.",
    detail: "Park Slope, Brooklyn",
  },
  {
    quote:
      "Professional, responsive, and incredibly strategic. Jonah isn't just an agent — he's an advisor who truly has your best interests at heart.",
    name: "Lisa & James K.",
    detail: "Tribeca, Manhattan",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-dark-lighter">
      <div className="max-w-5xl mx-auto">
        <p className="text-blue text-sm font-semibold tracking-[0.3em] uppercase text-center mb-3">
          Client Stories
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
          What Sellers Are Saying
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-dark-card border border-white/5 rounded-lg p-8"
            >
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-gray-500">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
