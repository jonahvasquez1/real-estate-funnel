import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-dark-lighter" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="text-blue text-sm font-semibold tracking-[0.3em] uppercase mb-6">
          NYC Real Estate Advisor
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Thinking About Selling Your{" "}
          <span className="text-blue">NYC Property?</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover what your home is really worth with our AI-powered valuation
          tool — then let me help you maximize every dollar.
        </p>
        <Link
          href="/estimate"
          className="inline-block bg-blue hover:bg-blue-light text-white font-bold text-lg px-12 py-5 rounded-lg shadow-[0_0_30px_rgba(137,207,240,0.3)] hover:shadow-[0_0_40px_rgba(137,207,240,0.5)] transition-all"
        >
          Get Your Free Home Valuation
        </Link>
        <p className="text-gray-500 text-sm mt-4">
          No obligation. Results in 30 seconds.
        </p>
      </div>
    </section>
  );
}
