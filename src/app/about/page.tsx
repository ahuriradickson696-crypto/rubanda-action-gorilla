import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Our story, mission, vision, leadership and governance.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-24 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Who We Are</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">A Ugandan organisation at the edge of Bwindi.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Rubanda Gorilla Action and Development Group works at the intersection of gorilla conservation, forest restoration and community development around Bwindi Impenetrable National Park. We believe that protecting wildlife and improving local livelihoods are not separate goals — they are the same work.</p>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-3">
          {[
            { t: "Our Mission", d: "To protect mountain gorillas and their habitat while improving the wellbeing of the communities who live alongside them." },
            { t: "Our Vision", d: "A future where wildlife, people and nature thrive together in the Rubanda landscape." },
            { t: "Our Values", d: "Community first. Scientific rigour. Transparency. Long-term commitment. Ugandan leadership." },
          ].map((c) => (
            <div key={c.t} className="border-t-2 border-emerald pt-6">
              <h3 className="text-2xl text-forest">{c.t}</h3>
              <p className="mt-3 text-charcoal/80 leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-forest text-ivory">
        <div className="container-editorial">
          <p className="text-gold-light uppercase tracking-[0.3em] text-xs mb-4">Governance</p>
          <h2 className="text-3xl sm:text-4xl max-w-3xl leading-tight">Accountable to our community and our partners.</h2>
          <p className="mt-6 max-w-2xl text-ivory/70">Our board of directors, management team and financial reports will be published here as they are finalised.</p>
          <Link href="/contact" className="btn-ghost mt-10">Request our governance pack</Link>
        </div>
      </section>
    </>
  );
}