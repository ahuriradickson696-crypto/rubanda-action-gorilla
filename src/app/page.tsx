import Link from "next/link";
import { org, programmes } from "@/lib/org";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/50 to-forest/95" />
        <div className="relative z-10 container-editorial text-center text-ivory pt-24">
          <p className="text-gold-light uppercase tracking-[0.3em] text-xs mb-6">{org.shortName} · {org.district}</p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl leading-tight max-w-5xl mx-auto">Building Inclusive Communities.<br />Advancing Sustainable Development.</h1>
          <p className="mt-8 text-lg sm:text-xl text-ivory/90 max-w-3xl mx-auto">{org.name} ({org.shortName}) is a community-based organisation in Rubanda District, Uganda, committed to promoting environmental conservation, disability inclusion, community health, nutrition, education and sustainable development.</p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programmes" className="btn-primary">Explore Our Programmes</Link>
            <Link href="/partnerships" className="btn-ghost">Partner With Us</Link>
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-2 items-start">
          <div>
            <p className="eyebrow-light">Welcome to {org.shortName}</p>
            <h2 className="section-title">Development is most meaningful when communities shape their own future.</h2>
          </div>
          <div className="text-charcoal/80 leading-relaxed space-y-4">
            <p>{org.shortName} works to encourage community-led approaches to development by promoting awareness, inclusion, environmental responsibility and initiatives that address important social and community needs.</p>
            <p>Our work is guided by the understanding that environmental wellbeing, human dignity, health, education and social participation are interconnected elements of sustainable development.</p>
            <p>We work towards a society in which every individual has the opportunity to contribute to community development and benefit from a healthier, more inclusive and sustainable environment.</p>
          </div>
        </div>
      </section>

      {/* AREAS OF FOCUS */}
      <section className="py-24 bg-forest text-ivory">
        <div className="container-editorial">
          <p className="eyebrow-dark">Our Areas of Focus</p>
          <h2 className="text-3xl sm:text-5xl max-w-3xl leading-tight">Four programme areas. One integrated approach.</h2>
          <p className="mt-4 max-w-2xl text-ivory/80">RUGODE&apos;s registered organisational objectives provide the foundation for its programme areas.</p>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {programmes.map((p) => (
              <div key={p.id} className="bg-forest/50 border border-ivory/15 rounded-2xl p-8">
                <div className="w-12 h-1 rounded mb-6 bg-gold-light" />
                <h3 className="text-2xl text-ivory">{p.title}</h3>
                <p className="mt-3 text-sm text-gold-light italic">{p.tagline}</p>
                <p className="mt-4 text-ivory/80 leading-relaxed">{p.intro.substring(0, 180)}…</p>
                <Link href={"/programmes#" + p.id} className="mt-6 inline-block text-gold-light text-sm font-medium">Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGISTRATION STRIP */}
      <section className="py-16 bg-ivory border-b border-charcoal/10">
        <div className="container-editorial grid gap-8 md:grid-cols-4 text-center">
          <div><p className="text-xs uppercase tracking-widest text-emerald-deep mb-2">Registered</p><p className="text-2xl text-forest">{org.registrationDate}</p></div>
          <div><p className="text-xs uppercase tracking-widest text-emerald-deep mb-2">Registration No.</p><p className="text-lg text-forest">{org.registrationNumber}</p></div>
          <div><p className="text-xs uppercase tracking-widest text-emerald-deep mb-2">Type</p><p className="text-lg text-forest">Community Based Organisation</p></div>
          <div><p className="text-xs uppercase tracking-widest text-emerald-deep mb-2">Location</p><p className="text-lg text-forest">{org.district}, Uganda</p></div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="py-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-2">
          <div className="border-t-2 border-emerald pt-6">
            <h3 className="text-2xl text-forest">Our Mission</h3>
            <p className="mt-4 text-charcoal/80 leading-relaxed">To promote inclusive and sustainable community development through environmental conservation, disability inclusion, health awareness, nutrition, education and community empowerment.</p>
            <p className="mt-4 text-xs text-charcoal/60 italic">Proposed mission statement — subject to formal organisational approval.</p>
          </div>
          <div className="border-t-2 border-emerald pt-6">
            <h3 className="text-2xl text-forest">Our Vision</h3>
            <p className="mt-4 text-charcoal/80 leading-relaxed">A healthy, inclusive and sustainable society in which communities are empowered, persons with disabilities participate fully and the environment is protected for future generations.</p>
            <p className="mt-4 text-xs text-charcoal/60 italic">Proposed vision statement — subject to formal organisational approval.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80')" }} />
        <div className="absolute inset-0 bg-forest/85" />
        <div className="relative z-10 container-editorial text-center text-ivory">
          <h2 className="text-3xl sm:text-5xl max-w-3xl mx-auto leading-tight">Together, we can create lasting change.</h2>
          <p className="mt-6 max-w-xl mx-auto text-ivory/90">We welcome collaboration with individuals, institutions, development organisations and partners who share our commitment to positive community change.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/partnerships" className="btn-primary">Become a Partner</Link>
            <Link href="/contact" className="btn-ghost">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}