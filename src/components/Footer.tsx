import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory/80">
      <div className="container-editorial py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-ivory text-xl">Rubanda Gorilla Action<br />and Development Group</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed">Working towards a future where wildlife, people and nature thrive together around Bwindi Impenetrable National Park, Rubanda District, Uganda.</p>
          <p className="mt-6 text-xs uppercase tracking-widest text-gold">Conservation · Community · Action</p>
        </div>
        <div>
          <h4 className="text-ivory mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/programmes" className="hover:text-gold">Programmes</Link></li>
            <li><Link href="/projects" className="hover:text-gold">Projects</Link></li>
            <li><Link href="/impact" className="hover:text-gold">Impact</Link></li>
            <li><Link href="/news" className="hover:text-gold">News & Stories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-ivory mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Rubanda District, Uganda</li>
            <li><a href="mailto:info@rubandagorilla.org" className="hover:text-gold">info@rubandagorilla.org</a></li>
            <li><Link href="/get-involved" className="hover:text-gold">Partner with us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Enquiries</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Rubanda Gorilla Action and Development Group. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/legal" className="hover:text-gold">Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}