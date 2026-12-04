import type { Metadata } from "next";
import Link from "next/link";
import { programmes } from "@/lib/org";

export const metadata: Metadata = {
  title: "Our Programmes",
  description: "Environmental conservation, disability inclusion, community health and nutrition, education, research and sanitation.",
};

export default function ProgrammesPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Thematic Areas</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Advancing community development through four key areas.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">RUGODE&apos;s registered organisational objectives provide the foundation for its programme areas. Each theme is designed to strengthen community participation, inclusion and sustainable development.</p>
        </div>
      </section>

      {programmes.map((p, i) => (
        <section key={p.id} id={p.id} className={"py-20 " + (i % 2 === 0 ? "bg-ivory" : "bg-white")}>
          <div className="container-editorial">
            <div className="grid gap-12 md:grid-cols-3">
              <div>
                <p className="eyebrow-light">{`Programme 0${i + 1}`}</p>
                <h2 className="text-3xl sm:text-4xl text-forest leading-tight">{p.title}</h2>
                <p className="mt-4 text-sm text-gold-deep italic">{p.tagline}</p>
                <p className="mt-6 text-xs uppercase tracking-widest text-emerald-deep">{p.sdg}</p>
              </div>
              <div className="md:col-span-2 space-y-6">
                <p className="text-charcoal/80 leading-relaxed text-lg">{p.intro}</p>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-forest mb-3">Programme focus</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {p.focus.map((f) => (
                      <li key={f} className="text-charcoal/80 text-sm flex gap-2"><span className="text-emerald-deep">▸</span>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-l-2 border-emerald pl-4">
                  <p className="text-xs uppercase tracking-widest text-emerald-deep mb-1">Our intended contribution</p>
                  <p className="text-charcoal/80 leading-relaxed">{p.contribution}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 bg-forest text-ivory">
        <div className="container-editorial">
          <p className="eyebrow-dark">SDG Alignment</p>
          <h2 className="text-3xl sm:text-4xl leading-tight mb-4 max-w-3xl">Working towards the Sustainable Development Goals.</h2>
          <p className="text-ivory/80 max-w-2xl mb-10">These are proposed areas of alignment with the United Nations Sustainable Development Goals, not a claim that RUGODE is an official UN partner or accredited organisation.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { code: "SDG 3",  title: "Good Health and Well-being", area: "Health and nutrition awareness" },
              { code: "SDG 4",  title: "Quality Education",          area: "Education, research and community learning" },
              { code: "SDG 6",  title: "Clean Water and Sanitation", area: "Health and sanitation awareness" },
              { code: "SDG 10", title: "Reduced Inequalities",       area: "Disability inclusion and equal participation" },
              { code: "SDG 15", title: "Life on Land",               area: "Environmental conservation" },
              { code: "SDG 17", title: "Partnerships for the Goals", area: "Institutional cooperation and development partnerships" },
            ].map((s) => (
              <div key={s.code} className="border border-ivory/20 rounded-xl p-5">
                <p className="text-gold-light text-sm font-medium">{s.code}</p>
                <p className="mt-1 text-ivory font-medium">{s.title}</p>
                <p className="mt-2 text-ivory/70 text-sm">{s.area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ivory text-center">
        <div className="container-editorial">
          <h2 className="text-3xl sm:text-4xl max-w-2xl mx-auto text-forest">Want to support a specific programme?</h2>
          <p className="mt-4 text-charcoal/80 max-w-xl mx-auto">We welcome collaboration with organisations and individuals who share our development priorities.</p>
          <Link href="/partnerships" className="btn-primary mt-8">Explore Partnership</Link>
        </div>
      </section>
    </>
  );
}