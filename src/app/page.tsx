import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/40 to-forest/90" />
        <div className="relative z-10 container-editorial text-center text-ivory pt-24">
          <p className="text-gold-light uppercase tracking-[0.3em] text-xs mb-6">Rubanda District · Uganda</p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl leading-tight max-w-5xl mx-auto">Protecting Nature.<br />Empowering Communities.<br />Building Tomorrow.</h1>
          <p className="mt-8 text-lg sm:text-xl text-ivory/85 max-w-2xl mx-auto">Working towards a future where wildlife, people and nature thrive together around Bwindi Impenetrable National Park.</p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programmes" className="btn-primary">Explore Our Work</Link>
            <Link href="/get-involved" className="btn-ghost">Become a Partner</Link>
          </div>
        </div>
      </section>

      <section className="bg-forest text-ivory py-24">
        <div className="container-editorial">
          <p className="text-gold-light uppercase tracking-[0.3em] text-xs mb-4">Measurable Impact</p>
          <h2 className="text-3xl sm:text-5xl max-w-3xl leading-tight">Real outcomes, documented on the ground.</h2>
          <p className="mt-4 max-w-2xl text-ivory/70">Figures are published only when independently verified.</p>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[{ v: "—", l: "Hectares under restoration" }, { v: "—", l: "Community members reached" }, { v: "—", l: "Trees planted" }, { v: "—", l: "Active project sites" }].map((s) => (
              <div key={s.l} className="border-t border-ivory/20 pt-6">
                <p className="text-5xl text-gold">{s.v}</p>
                <p className="mt-3 text-sm text-ivory/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Our Programmes</p>
          <h2 className="section-title">Conservation and community, inseparable.</h2>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              { t: "Wildlife & Gorilla Conservation", d: "Supporting protection of mountain gorilla habitat and wildlife corridors around Bwindi.", c: "bg-emerald" },
              { t: "Forest Protection & Restoration", d: "Reforestation, native tree planting and restoration of degraded buffer zones.", c: "bg-earth" },
              { t: "Community Empowerment", d: "Livelihoods, skills development and women's and youth initiatives for local families.", c: "bg-forest" },
              { t: "Environmental Education", d: "Awareness, school programmes and training for the next generation of stewards.", c: "bg-gold" },
            ].map((p) => (
              <div key={p.t} className="rounded-2xl bg-white p-10 shadow-sm hover:shadow-xl transition-shadow">
                <div className={p.c + " w-12 h-1 rounded mb-6"} />
                <h3 className="text-2xl text-forest">{p.t}</h3>
                <p className="mt-4 text-charcoal/80 leading-relaxed">{p.d}</p>
                <Link href="/programmes" className="mt-8 inline-block text-emerald text-sm font-medium">Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80')" }} />
        <div className="absolute inset-0 bg-forest/80" />
        <div className="relative z-10 container-editorial text-center text-ivory">
          <h2 className="text-3xl sm:text-5xl max-w-3xl mx-auto leading-tight">Be part of the story.</h2>
          <p className="mt-6 max-w-xl mx-auto text-ivory/85">Whether you are a donor, partner, volunteer or neighbour — there is a place for you in this work.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/get-involved" className="btn-primary">Get Involved</Link>
            <Link href="/contact" className="btn-ghost">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}