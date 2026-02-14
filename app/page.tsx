import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Testimonials />

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-blue text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            Your Trusted Advisor
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Meet Jonah Vasquez
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            With over a decade of experience navigating the NYC real estate
            market, I specialize in helping homeowners sell their properties for
            maximum value. From pre-war co-ops in the Upper East Side to modern
            condos in DUMBO, I bring deep neighborhood expertise, strategic
            pricing, and a proven marketing approach to every listing.
          </p>
          <p className="text-gray-400 leading-relaxed mb-10">
            My clients trust me because I put their goals first — whether
            that&apos;s a fast sale, top dollar, or both. Let me show you what
            your property is worth and build a plan to get you there.
          </p>
          <Link
            href="/estimate"
            className="inline-block bg-blue hover:bg-blue-light text-dark font-bold px-10 py-4 rounded transition-colors"
          >
            Get Your Free Home Valuation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
