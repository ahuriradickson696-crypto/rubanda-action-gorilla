import type { Metadata } from "next";
import { org } from "@/lib/org";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How RUGODE collects, uses and protects personal information.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-24 bg-ivory">
      <div className="container-editorial max-w-3xl">
        <p className="eyebrow-light">Privacy</p>
        <h1 className="text-4xl sm:text-5xl text-forest leading-tight">Privacy Notice</h1>
        <p className="mt-6 text-sm text-charcoal/60 italic">Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}</p>

        <div className="mt-10 space-y-8 text-charcoal/80 leading-relaxed">
          <div>
            <h2 className="text-2xl text-forest mb-3">Who we are</h2>
            <p>{org.name} ({org.shortName}) is a Community Based Organisation registered by the {org.registrationAuthority} under registration number {org.registrationNumber}. Our physical address is {org.physicalAddress}.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">What information we collect</h2>
            <p>When you contact us through our website, we may receive the following information that you voluntarily provide:</p>
            <ul className="mt-3 space-y-2 list-disc pl-6">
              <li>Your name</li>
              <li>Your email address</li>
              <li>Your organisation (if provided)</li>
              <li>Your country (if provided)</li>
              <li>The content of your message</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">How we use your information</h2>
            <p>We use the information you provide only to respond to your enquiry. We do not sell, rent or trade personal information with third parties. We do not use your information for marketing purposes without your explicit consent.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">How we protect your information</h2>
            <p>We handle personal information responsibly, restrict access to those who need it to respond to your enquiry, and retain it only as long as necessary.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">Photographs and consent</h2>
            <p>Where we publish photographs of community members, staff, volunteers or beneficiaries, we seek appropriate consent before publication. Individuals may request the removal of their photograph by contacting us.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">Your rights</h2>
            <p>You may contact us at any time to request access to, correction of, or deletion of the personal information we hold about you.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">Contact</h2>
            <p>For any privacy-related enquiry, please contact <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a> or write to us at {org.postalAddress}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}