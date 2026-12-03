import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Our Impact", description: "Achievements, reports, statistics and testimonials." };
export default function ImpactPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Impact & Accountability</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Numbers we can defend. Stories we can prove.</h1>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-8 md:grid-cols-3">
          {[
            { t: "Annual Reports", d: "Audited financials and programme outcomes, year by year." },
            { t: "Field Evidence", d: "Photos, GPS data and monitoring records from active projects." },
            { t: "Community Voices", d: "Testimonials from the people we work alongside." },
          ].map((c) => (
            <div key={c.t} className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl text-forest">{c.t}</h3>
              <p className="mt-3 text-charcoal/80 leading-relaxed">{c.d}</p>
              <p className="mt-6 text-sm text-charcoal/60 italic">Coming soon</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-24 bg-forest text-ivory text-center">
        <div className="container-editorial">
          <h2 className="text-3xl sm:text-4xl max-w-2xl mx-auto">Request a full impact briefing.</h2>
          <Link href="/contact" className="btn-primary mt-8">Contact Us</Link>
        </div>
      </section>
    </>
  );
}