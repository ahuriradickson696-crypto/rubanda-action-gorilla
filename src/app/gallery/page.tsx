import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gallery", description: "Photography, videos and documentaries." };
export default function GalleryPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">In Pictures</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-3xl">A window into the field.</h1>
        </div>
      </section>
      <section className="pb-24 bg-ivory">
        <div className="container-editorial">
          <div className="rounded-2xl border-2 border-dashed border-charcoal/20 p-16 text-center">
            <p className="text-charcoal/80 text-lg">Photo and video galleries will appear here.</p>
          </div>
        </div>
      </section>
    </>
  );
}