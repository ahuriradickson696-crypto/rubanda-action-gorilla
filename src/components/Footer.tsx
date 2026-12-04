import Link from "next/link";
import { org } from "@/lib/org";

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory/80">
      <div className="container-editorial py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-ivory text-lg leading-snug">{org.name}</p>
          <p className="text-gold-light text-xs uppercase tracking-widest mt-1">({org.shortName})</p>
          <p className="mt-4 text-sm leading-relaxed max-w-xs">{org.tagline}</p>
          <p className="mt-6 text-xs uppercase tracking-widest text-gold-light">Registered CBO · {org.registrationNumber}</p>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-ivory text-sm uppercase tracking-widest mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold-light">About Us</Link></li>
            <li><Link href="/programmes" className="hover:text-gold-light">Programmes</Link></li>
            <li><Link href="/projects" className="hover:text-gold-light">Projects</Link></li>
            <li><Link href="/impact" className="hover:text-gold-light">Impact</Link></li>
            <li><Link href="/governance" className="hover:text-gold-light">Governance</Link></li>
            <li><Link href="/partnerships" className="hover:text-gold-light">Partnerships</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-ivory text-sm uppercase tracking-widest mb-4">Programmes</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/programmes#environment" className="hover:text-gold-light">Environmental Conservation</Link></li>
            <li><Link href="/programmes#disability" className="hover:text-gold-light">Disability Inclusion</Link></li>
            <li><Link href="/programmes#health" className="hover:text-gold-light">Health & Nutrition</Link></li>
            <li><Link href="/programmes#education" className="hover:text-gold-light">Education & Sanitation</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-ivory text-sm uppercase tracking-widest mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>{org.physicalAddress}</li>
            <li>Postal: {org.postalAddress}</li>
            <li><a href={`mailto:${org.email}`} className="hover:text-gold-light">{org.email}</a> <span className="text-ivory/40 text-xs">({org.emailStatus})</span></li>
            <li><Link href="/get-involved" className="hover:text-gold-light">Partner with us</Link></li>
            <li><Link href="/contact" className="hover:text-gold-light">Enquiries</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} {org.name} ({org.shortName}). All rights reserved.</p>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link href="/privacy" className="hover:text-gold-light">Privacy</Link>
            <Link href="/legal" className="hover:text-gold-light">Legal</Link>
            <Link href="/legal#accessibility" className="hover:text-gold-light">Accessibility</Link>
            <Link href="/legal#safeguarding" className="hover:text-gold-light">Safeguarding</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}