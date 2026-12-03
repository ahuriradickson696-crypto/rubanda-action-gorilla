"use client";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");
    const body = "Name: " + name + "%0D%0AEmail: " + email + "%0D%0A%0D%0A" + message;
    window.location.href = "mailto:info@rubandagorilla.org?subject=" + encodeURIComponent(String(subject)) + "&body=" + body;
    setStatus("Your email client should open shortly. If it doesn't, email us directly at info@rubandagorilla.org.");
  }

  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Get in Touch</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">We would like to hear from you.</h1>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl text-forest mb-6">Contact details</h2>
            <div className="space-y-4 text-charcoal/80">
              <p><strong className="text-forest">Location:</strong> Rubanda District, Uganda</p>
              <p><strong className="text-forest">Email:</strong> <a href="mailto:info@rubandagorilla.org" className="text-emerald underline">info@rubandagorilla.org</a></p>
              <p><strong className="text-forest">Partnerships:</strong> <a href="mailto:partners@rubandagorilla.org" className="text-emerald underline">partners@rubandagorilla.org</a></p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Your name</label>
              <input name="name" required className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Email</label>
              <input name="email" type="email" required className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Subject</label>
              <select name="subject" className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald">
                <option>General enquiry</option>
                <option>Partnership</option>
                <option>Donation</option>
                <option>Media</option>
                <option>Volunteering</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-2">Message</label>
              <textarea name="message" required rows={5} className="w-full border border-charcoal/20 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald" />
            </div>
            <button type="submit" className="btn-primary w-full">Send message</button>
            {status && <p className="text-sm text-emerald">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}