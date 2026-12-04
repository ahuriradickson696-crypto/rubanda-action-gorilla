import type { Metadata } from "next";
import Link from "next/link";
import { org, leadership, governancePrinciples, policyCommitments } from "@/lib/org";

export const metadata: Metadata = {
  title: "Governance & Leadership",
  description: "Responsible leadership and transparent operations at RUGODE.",
};

export default function GovernancePage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Governance & Leadership</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Responsible leadership. Transparent operations.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Good governance is fundamental to organisational credibility, public trust and sustainable development. {org.shortName} recognises the importance of accountable leadership, proper organisational administration, transparent financial management and responsible decision-making.</p>
        </div>
      </section>

      <section className="pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Registered Identity</p>
          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl text-forest">Registration</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-charcoal/60">Registered name</dt><dd className="text-charcoal/90 font-medium">{org.name}</dd></div>
                <div><dt className="text-charcoal/60">Registration number</dt><dd className="text-charcoal/90 font-medium">{org.registrationNumber}</dd></div>
                <div><dt className="text-charcoal/60">Registration date</dt><dd className="text-charcoal/90 font-medium">{org.registrationDate}</dd></div>
                <div><dt className="text-charcoal/60">Authority</dt><dd className="text-charcoal/90 font-medium">{org.registrationAuthority}</dd></div>
                <div><dt className="text-charcoal/60">Type</dt><dd className="text-charcoal/90 font-medium">{org.type}</dd></div>
              </dl>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl text-forest">Leadership</h3>
              <ul className="mt-4 space-y-4">
                {leadership.map((l) => (
                  <li key={l.name}>
                    <p className="text-charcoal font-medium">{l.name}</p>
                    <p className="text-emerald-deep text-sm">{l.role}</p>
                    <p className="text-charcoal/60 text-xs italic">{l.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-charcoal/60 italic">Current leadership and governing structure will be published following formal confirmation by the organisation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-forest text-ivory">
        <div className="container-editorial">
          <p className="eyebrow-dark">Governance Principles</p>
          <h2 className="text-3xl sm:text-4xl leading-tight mb-8">{org.shortName} is committed to:</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {governancePrinciples.map((g) => (
              <li key={g} className="flex gap-3 text-ivory/90"><span className="text-gold-light">✓</span>{g}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Policy Commitments</p>
          <h2 className="section-title">Our commitment to responsible development.</h2>
          <p className="mt-4 max-w-2xl text-charcoal/80">The organisation will develop, formally approve and implement policies covering the areas below.</p>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {policyCommitments.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg text-forest">{p.title}</h3>
                <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-charcoal/60 italic max-w-2xl">These are recommended institutional policy areas. The website describes a policy as adopted only once the organisation has formally approved it and put the necessary procedures in place.</p>
        </div>
      </section>

      <section className="py-16 bg-white text-center">
        <div className="container-editorial">
          <p className="text-charcoal/80">For governance documents, please <Link href="/contact" className="text-emerald-deep underline">contact us</Link>.</p>
        </div>
      </section>
    </>
  );
}