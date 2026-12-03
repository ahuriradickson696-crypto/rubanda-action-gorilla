import type { Metadata } from "next";
export const metadata: Metadata = { title: "Legal Information", description: "Terms, registration details and disclosures." };
export default function LegalPage() {
  return (
    <section className="pt-40 pb-24 bg-ivory">
      <div className="container-editorial">
        <p className="eyebrow-light">Legal</p>
        <h1 className="text-4xl sm:text-5xl text-forest leading-tight max-w-3xl">Legal Information</h1>
        <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed">Organisation registration details, terms of use and legal disclosures will appear here.</p>
      </div>
    </section>
  );
}