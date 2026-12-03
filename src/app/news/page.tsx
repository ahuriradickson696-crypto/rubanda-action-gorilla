import type { Metadata } from "next";
export const metadata: Metadata = { title: "News & Stories", description: "Updates, field reports, events and publications." };
export default function NewsPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Latest Updates</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">Field reports, events and community stories.</h1>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial">
          <div className="rounded-2xl border-2 border-dashed border-charcoal/20 p-16 text-center">
            <p className="text-charcoal/80 text-lg">News and field reports will be published here.</p>
          </div>
        </div>
      </section>
    </>
  );
}