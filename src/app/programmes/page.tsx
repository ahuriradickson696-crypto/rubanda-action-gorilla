import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Programmes",
  description: "Conservation, forest restoration, community empowerment and environmental education.",
};

const programmes = [
  { t: "Wildlife & Gorilla Conservation", d: "Supporting protection of mountain gorilla habitat, wildlife corridors and anti-poaching efforts around Bwindi Impenetrable National Park.", c: "bg-emerald" },
  { t: "Forest Protection & Restoration", d: "Reforestation with native species, restoration of degraded buffer zones and long-term monitoring of restored plots.", c: "bg-earth" },
  { t: "Community Empowerment", d: "Livelihoods support, skills development, women's cooperatives and youth initiatives for families living near the park boundary.", c: "bg-forest" },
  { t: "Environmental Education", d: "School programmes, community awareness and training to build the next generation of conservation stewards.", c: "bg-gold" },
  { t: "Sustainable Livelihoods", d: "Agriculture, beekeeping, craft and tourism-linked income opportunities that reduce pressure on forest resources.", c: "bg-emerald" },
  { t: "Community-Based Tourism", d: "Working with local guides and lodges to ensure tourism revenue reaches the communities that protect the forest.", c: "bg-earth" },
];

export default function ProgrammesPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Thematic Areas</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Programmes that link conservation and community.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Each programme is designed to protect wildlife while improving the wellbeing of local families.</p>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <div key={p.t} className="rounded-2xl bg-white p-10 shadow-sm hover:shadow-xl transition-shadow">
              <div className={p.c + " w-12 h-1 rounded mb-6"} />
              <h3 className="text-2xl text-forest">{p.t}</h3>
              <p className="mt-4 text-charcoal/80 leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-24 bg-forest text-ivory text-center">
        <div className="container-editorial">
          <h2 className="text-3xl sm:text-4xl max-w-2xl mx-auto">Want to support a specific programme?</h2>
          <Link href="/get-involved" className="btn-primary mt-8">Get Involved</Link>
        </div>
      </section>
    </>
  );
}