"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

function ResultsContent() {
  const params = useSearchParams();
  const range = params.get("range") || "$1,200,000 – $1,450,000";
  const analysis = params.get("analysis") || "";
  const address = params.get("address") || "Your Property";
  const borough = params.get("borough") || "";
  const name = params.get("name") || "";

  const firstName = name.split(" ")[0];

  return (
    <main className="pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-blue text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            Your Valuation Is Ready
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            {firstName ? `${firstName}, here's` : "Here's"} your estimate
          </h1>
          <p className="text-gray-500">
            {address}
            {borough ? `, ${borough}` : ""}
          </p>
        </div>

        <div className="bg-dark-lighter border border-blue/20 rounded-xl p-10 text-center mb-8">
          <p className="text-sm text-gray-400 uppercase tracking-wider mb-3">
            Estimated Market Value
          </p>
          <p className="text-4xl sm:text-5xl font-bold text-blue mb-6">
            {range}
          </p>
          {analysis && (
            <p className="text-gray-400 leading-relaxed max-w-xl mx-auto">
              {analysis}
            </p>
          )}
        </div>

        <div className="bg-dark-lighter border border-white/5 rounded-xl p-8 text-center mb-8">
          <h2 className="text-2xl font-bold mb-3">
            Want an Exact Valuation?
          </h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            AI estimates are a great starting point, but nothing replaces a
            personalized analysis from a local expert. Book a free consultation
            with Jonah to get an exact number.
          </p>
          <a
            href="mailto:jonah@jonahvasquez.com?subject=Free Consultation Request"
            className="inline-block bg-blue hover:bg-blue-light text-dark font-bold text-lg px-10 py-4 rounded transition-colors mb-3"
          >
            Book a Free Consultation
          </a>
          <p className="text-sm text-gray-500">
            Or call directly: (212) 555-0199
          </p>
        </div>

        <div className="text-center">
          <Link
            href="/estimate"
            className="text-blue hover:text-blue-light text-sm transition-colors"
          >
            &larr; Run another valuation
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div className="pt-28 pb-20 px-6 text-center text-gray-400">
            Loading results...
          </div>
        }
      >
        <ResultsContent />
      </Suspense>
      <Footer />
    </>
  );
}
