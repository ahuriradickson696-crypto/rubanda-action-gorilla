"use client";
import { useState } from "react";
import { org } from "@/lib/org";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      "Full name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Organisation: " + (data.get("organisation") || "(none)"),
      "Country: " + (data.get("country") || "(not specified)"),
      "Subject: " + data.get("subject"),
      "",
      String(data.get("message")),
    ];
    const body = encodeURIComponent(lines.join("\n"));
    const subject = encodeURIComponent("Website enquiry: " + data.get("subject"));
    window.location.href = "mailto:" + org.email + "?subject=" + subject + "&body=" + body;
    setStatus("Your email client should open shortly. If it does not, please email us directly at " + org.email + ".");
  }

  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Contact Us</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">We welcome enquiries from partners, communities and institutions.</h1>
          <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">We welcome enquiries from community members, institutions, development partners, volunteers, researchers and individuals interested in our work.</p>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl text-forest mb-6">Organisation details</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-charcoal/60">Organisation</dt>
                <dd className="text-charcoal font-medium">{org.name} ({org.shortName})</dd>
              </div>
              <div>
                <dt className="text-charcoal/60">Physical location</dt>
                <dd className="text-charcoal">{org.physicalAddress}</dd>
              </div>
              <div>
                <dt className="text-charcoal/60">Postal address</dt>
                <dd className="text-charcoal">{org.postalAddress}</dd>
              </div>
              <div>
                <dt className="text-charcoal/60">Registration number</dt>
                <dd className="text-charcoal">{org.registrationNumber}</dd>
              </div>
              <div>
                <dt className="text-charcoal/60">Email</dt>
                <dd className="text-charcoal">
                  <a href={"mailto:" + org.email} className="text-emerald-deep underline">{org.email}</a>
                  {" "}<span className="text-charcoal/50 text-xs">({org.emailStatus})</span>
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/60">Telephone</dt>
                <dd className="text-charcoal">{org.phone} <span className="text-charcoal/50 text-xs">({org.phoneStatus})</span></dd>
              </div>
            </dl>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Full name *</label>
              <input name="name" required className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Email address *</label>
              <input name="email" type="email" required className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-forest mb-2">Organisation</label>
                <input name="organisation" className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
              </div>
              <div>
                <label className="block text-sm font-medium text-forest mb-2">Country</label>
                <input name="country" className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Subject of enquiry</label>
              <select name="subject" className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald">
                <option>General enquiry</option>
                <option>Partnership</option>
                <option>Donation or support</option>
                <option>Media</option>
                <option>Volunteering</option>
                <option>Research collaboration</option>
                <option>Complaint or feedback</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Message *</label>
              <textarea name="message" required rows={5} className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <button type="submit" className="btn-primary w-full">Send enquiry</button>
            {status && <p className="text-sm text-emerald-deep">{status}</p>}
            <p className="text-xs text-charcoal/60">By sending this enquiry you agree to our <a href="/privacy" className="underline">privacy notice</a>. We will only use your information to respond to your enquiry.</p>
          </form>
        </div>
      </section>
    </>
  );
}