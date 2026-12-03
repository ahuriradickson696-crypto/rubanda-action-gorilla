import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Get Involved", description: "Volunteer, donate, partner and support initiatives." };
export default function GetInvolvedPage() {
  const ways = [
    { t: "Donate", d: "Support our conservation and community programmes with a one-off or monthly gift.", cta: "Contact us to donate", href: "/contact" },
    { t: "Partner", d: "Foundations, corporates, government and NGOs — let's build a programme together.", cta: "Start a partnership", href: "/contact" },
    { t: "Volunteer", d: "Field, research and communications roles. Remote and on-site opportunities available.", cta: "Volunteer with us", href: "/contact" },
  ];
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Join the Work</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">There is a place for you in this work.</h1>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-8 md:grid-cols-3">
          {ways.map((w) => (
            <div key={w.t} className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl text-forest">{w.t}</h3>
              <p className="mt-3 text-charcoal/80 leading-relaxed">{w.d}</p>
              <Link href={w.href} className="mt-6 inline-block text-emerald font-medium underline">{w.cta} →</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}