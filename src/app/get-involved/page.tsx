import type { Metadata } from "next";
import Link from "next/link";
import { org } from "@/lib/org";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Volunteer, partner, support or share the work of RUGODE.",
};

export default function GetInvolvedPage() {
  const ways = [
    { t: "Volunteer",      d: "Contribute your skills, experience and time to community development initiatives.", cta: "Explore volunteering", href: "/contact" },
    { t: "Become a Partner", d: "Explore opportunities for collaboration with RUGODE in its programme areas.", cta: "Start a conversation", href: "/partnerships" },
    { t: "Support Our Work", d: "Support verified organisational initiatives through approved and transparent contribution channels.", cta: "Request donation details", href: "/contact" },
    { t: "Share Our Mission", d: "Help raise awareness about environmental conservation, disability inclusion, health, nutrition and sustainable development.", cta: "Contact for materials", href: "/contact" },
  ];
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Get Involved</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Be part of the change.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Community development is a shared responsibility. Individuals and institutions can contribute to positive change through participation, knowledge, collaboration and support.</p>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-6 md:grid-cols-2">
          {ways.map((w) => (
            <div key={w.t} className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl text-forest">{w.t}</h3>
              <p className="mt-3 text-charcoal/80 leading-relaxed">{w.d}</p>
              <Link href={w.href} className="mt-6 inline-block text-emerald-deep font-medium underline">{w.cta} →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-forest text-ivory text-center">
        <div className="container-editorial max-w-2xl">
          <p className="text-ivory/85 leading-relaxed">Contact our organisation to discuss opportunities for involvement. We welcome dialogue with individuals, institutions and partners who share our commitment to positive community change.</p>
          <Link href="/contact" className="btn-primary mt-8">Contact {org.shortName}</Link>
        </div>
      </section>
    </>
  );
}