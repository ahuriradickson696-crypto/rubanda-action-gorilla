import type { Metadata } from "next";
import Link from "next/link";
import { potentialPartners, areasForCollaboration } from "@/lib/org";

export const metadata: Metadata = {
  title: "Partnerships",
  description: "Collaborate with RUGODE on community development programmes.",
};

export default function PartnershipsPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Partnerships & Collaboration</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Together, we can create lasting change.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Sustainable community development is strengthened through cooperation, shared knowledge, institutional support and meaningful partnerships. RUGODE welcomes opportunities to collaborate with organisations and individuals who share its development priorities.</p>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow-light">Potential Partners</p>
            <ul className="mt-4 space-y-3">
              {potentialPartners.map((p) => (
                <li key={p} className="text-charcoal/80 flex gap-3"><span className="text-emerald-deep">◆</span>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow-light">Areas for Collaboration</p>
            <ul className="mt-4 space-y-3">
              {areasForCollaboration.map((a) => (
                <li key={a} className="text-charcoal/80 flex gap-3"><span className="text-emerald-deep">◆</span>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 bg-forest text-ivory text-center">
        <div className="container-editorial max-w-3xl">
          <p className="eyebrow-dark">Partner with RUGODE</p>
          <h2 className="text-3xl sm:text-4xl leading-tight">Let&apos;s work together to create meaningful and lasting community impact.</h2>
          <p className="mt-6 text-ivory/85">We welcome discussions with organisations interested in exploring collaborative initiatives, technical support, community engagement and sustainable development programmes.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
            <Link href="/get-involved" className="btn-ghost">Other Ways to Engage</Link>
          </div>
        </div>
      </section>
    </>
  );
}