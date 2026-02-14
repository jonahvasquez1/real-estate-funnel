import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ValuationForm from "@/components/ValuationForm";

export default function EstimatePage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue text-sm font-semibold tracking-[0.3em] uppercase mb-3">
              Free Home Valuation
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              What&apos;s Your Property Worth?
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
              Enter your property details below and our AI will analyze current
              market data to estimate your home&apos;s value.
            </p>
          </div>
          <div className="bg-dark-lighter border border-white/5 rounded-xl p-8">
            <ValuationForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
