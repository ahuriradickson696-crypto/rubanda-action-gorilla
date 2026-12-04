import type { Metadata } from "next";
import { org } from "@/lib/org";

export const metadata: Metadata = {
  title: "Legal & Institutional Information",
  description: "Registration details, accessibility and safeguarding commitments.",
};

export default function LegalPage() {
  return (
    <section className="pt-40 pb-24 bg-ivory">
      <div className="container-editorial max-w-3xl">
        <p className="eyebrow-light">Legal</p>
        <h1 className="text-4xl sm:text-5xl text-forest leading-tight">Legal & Institutional Information</h1>

        <div className="mt-10 space-y-12 text-charcoal/80 leading-relaxed">
          <div>
            <h2 className="text-2xl text-forest mb-3">Organisation registration</h2>
            <dl className="space-y-3 text-sm">
              <div><dt className="text-charcoal/60">Registered name</dt><dd className="text-charcoal font-medium">{org.name}</dd></div>
              <div><dt className="text-charcoal/60">Short name</dt><dd className="text-charcoal font-medium">{org.shortName}</dd></div>
              <div><dt className="text-charcoal/60">Registration number</dt><dd className="text-charcoal font-medium">{org.registrationNumber}</dd></div>
              <div><dt className="text-charcoal/60">Registration date</dt><dd className="text-charcoal font-medium">{org.registrationDate}</dd></div>
              <div><dt className="text-charcoal/60">Registration authority</dt><dd className="text-charcoal font-medium">{org.registrationAuthority}</dd></div>
              <div><dt className="text-charcoal/60">Organisation type</dt><dd className="text-charcoal font-medium">{org.type}</dd></div>
              <div><dt className="text-charcoal/60">Physical location</dt><dd className="text-charcoal font-medium">{org.physicalAddress}</dd></div>
              <div><dt className="text-charcoal/60">Postal address</dt><dd className="text-charcoal font-medium">{org.postalAddress}</dd></div>
            </dl>
          </div>

          <div id="accessibility">
            <h2 className="text-2xl text-forest mb-3">Accessibility statement</h2>
            <p>{org.shortName} is committed to making this website accessible to as many users as possible, including people with disabilities. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.</p>
            <p className="mt-3">If you experience any difficulty accessing content on this site, please contact us at <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a> so we can assist you and improve our accessibility.</p>
          </div>

          <div id="safeguarding">
            <h2 className="text-2xl text-forest mb-3">Safeguarding commitment</h2>
            <p>{org.shortName} is committed to the protection of children and at-risk adults from abuse, exploitation, neglect and harm in all organisational activities. We are committed to preventing sexual exploitation, abuse and harassment, and to ensuring safe and respectful engagement with the communities we serve.</p>
            <p className="mt-3">Any safeguarding concern should be reported to <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a>. All reports will be handled confidentially and taken seriously.</p>
          </div>

          <div id="complaints">
            <h2 className="text-2xl text-forest mb-3">Complaints and feedback</h2>
            <p>{org.shortName} welcomes feedback, including complaints, about our work. Feedback helps us improve. Please contact <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a> or write to {org.postalAddress}.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">Terms of use</h2>
            <p>The content of this website is provided for information about {org.shortName} and its work. We aim to keep information accurate and up to date but make no warranty as to completeness. Official documents are available on request.</p>
          </div>

          <div>
            <h2 className="text-2xl text-forest mb-3">Contact</h2>
            <p>For any legal or institutional enquiry, contact <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}