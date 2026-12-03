import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "How we handle your data." };
export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-24 bg-ivory">
      <div className="container-editorial">
        <p className="eyebrow-light">Privacy</p>
        <h1 className="text-4xl sm:text-5xl text-forest leading-tight max-w-3xl">Privacy Policy</h1>
        <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed">We respect your privacy. This page will contain the full privacy policy once legal review is complete. We do not share your contact information with third parties.</p>
      </div>
    </section>
  );
}