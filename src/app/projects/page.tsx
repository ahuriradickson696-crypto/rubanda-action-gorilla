import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Our Projects", description: "Project portfolio, locations, progress and outcomes." };
export default function ProjectsPage() {
  return (
    <section className="pt-40 pb-24 bg-ivory">
      <div className="container-editorial">
        <p className="eyebrow-light">Project Portfolio</p>
        <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Documented projects, on the ground.</h1>
        <p className="mt-8 max-w-2xl text-charcoal/80 leading-relaxed text-lg">Each project will have its own dedicated page covering location, objectives, target communities, activities and verified results.</p>
        <div className="mt-16 rounded-2xl border-2 border-dashed border-charcoal/20 p-16 text-center">
          <p className="text-charcoal/80 text-lg">Project pages are being prepared.</p>
          <p className="text-charcoal/60 mt-2">Check back soon, or <Link href="/contact" className="text-emerald underline">contact us</Link> for a project briefing.</p>
        </div>
      </div>
    </section>
  );
}