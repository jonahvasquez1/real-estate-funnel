"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const boroughs = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
];
const propertyTypes = ["Condo", "Co-op", "Townhouse", "Multi-Family", "Other"];

export default function ValuationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name") as string,
      email: form.get("email") as string,
      phone: form.get("phone") as string,
      address: form.get("address") as string,
      borough: form.get("borough") as string,
      unit: form.get("unit") as string,
      bedrooms: form.get("bedrooms") as string,
      bathrooms: form.get("bathrooms") as string,
      sqft: form.get("sqft") as string,
      propertyType: form.get("propertyType") as string,
    };

    try {
      const [estimateRes] = await Promise.all([
        fetch("/api/estimate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }),
        fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }),
      ]);

      if (!estimateRes.ok) throw new Error("Valuation request failed");

      const result = await estimateRes.json();
      const params = new URLSearchParams({
        range: result.estimatedRange,
        analysis: result.analysis,
        address: data.address,
        borough: data.borough,
        name: data.name,
      });
      router.push(`/results?${params.toString()}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  const inputClass =
    "w-full bg-dark-card border border-white/10 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue transition-colors";
  const labelClass = "block text-sm font-medium text-gray-400 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="text-blue text-sm font-semibold tracking-[0.2em] uppercase mb-1">
          Your Information
        </p>
        <div className="h-px bg-white/10 mb-5" />
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              name="name"
              required
              placeholder="John Smith"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email *</label>
            <input
              name="email"
              type="email"
              required
              placeholder="john@email.com"
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className={labelClass}>Phone</label>
          <input
            name="phone"
            type="tel"
            placeholder="(212) 555-0100"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <p className="text-blue text-sm font-semibold tracking-[0.2em] uppercase mb-1">
          Property Details
        </p>
        <div className="h-px bg-white/10 mb-5" />
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Street Address *</label>
            <input
              name="address"
              required
              placeholder="350 West 42nd Street"
              className={inputClass}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Borough *</label>
              <select name="borough" required className={inputClass}>
                <option value="">Select borough</option>
                {boroughs.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Apt / Unit</label>
              <input name="unit" placeholder="4B" className={inputClass} />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Bedrooms *</label>
              <select name="bedrooms" required className={inputClass}>
                <option value="">Select</option>
                {["Studio", "1", "2", "3", "4", "5+"].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Bathrooms *</label>
              <select name="bathrooms" required className={inputClass}>
                <option value="">Select</option>
                {["1", "1.5", "2", "2.5", "3", "3.5", "4+"].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Approx Sq Ft</label>
              <input
                name="sqft"
                type="number"
                placeholder="1200"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Property Type *</label>
            <select name="propertyType" required className={inputClass}>
              <option value="">Select type</option>
              {propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue hover:bg-blue-light disabled:opacity-50 text-dark font-bold text-lg py-4 rounded transition-colors"
      >
        {loading ? "Analyzing Your Property..." : "Get My Free Valuation"}
      </button>

      <p className="text-xs text-gray-600 text-center">
        Your information is kept confidential and will never be shared.
      </p>
    </form>
  );
}
