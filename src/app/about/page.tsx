import type { Metadata } from "next";
import { org, values } from "@/lib/org";

export const metadata: Metadata = {
  title: "About Us",
  description: "RUGODE history, mission, vision and core values. Registered Community Based Organisation in Rubanda District, Uganda.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Who We Are</p>
          <h1 className="text-4xl sm:text-6xl text-forest leading-tight max-w-4xl">{org.name} ({org.shortName})</h1>
          <p className="mt-8 max-w-3xl text-charcoal/80 leading-relaxed text-lg">{org.shortName} is a Community Based Organisation registered by the {org.registrationAuthority} in Uganda. The organisation&apos;s registration certificate is dated {org.registrationDate} under registration number {org.registrationNumber}.</p>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial grid gap-8 md:grid-cols-3">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl text-forest">Legal identity</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-charcoal/60">Registered name</dt><dd className="text-charcoal/90 font-medium">{org.name}</dd></div>
              <div><dt className="text-charcoal/60">Registration number</dt><dd className="text-charcoal/90 font-medium">{org.registrationNumber}</dd></div>
              <div><dt className="text-charcoal/60">Registration date</dt><dd className="text-charcoal/90 font-medium">{org.registrationDate}</dd></div>
              <div><dt className="text-charcoal/60">Authority</dt><dd className="text-charcoal/90 font-medium">{org.registrationAuthority}</dd></div>
              <div><dt className="text-charcoal/60">Type</dt><dd className="text-charcoal/90 font-medium">{org.type}</dd></div>
            </dl>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl text-forest">Location</h3>
            <p className="mt-4 text-sm text-charcoal/80 leading-relaxed">{org.physicalAddress}</p>
            <p className="mt-4 text-sm text-charcoal/80"><strong className="text-forest">Postal:</strong> {org.postalAddress}</p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl text-forest">Background</h3>
            <p className="mt-4 text-sm text-charcoal/80 leading-relaxed">{org.shortName} has historical organisational records under the earlier name {org.formerName}. These records reflect the organisation&apos;s earlier community engagement and development history.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-forest text-ivory">
        <div className="container-editorial max-w-4xl">
          <p className="eyebrow-dark">Our Background and History</p>
          <h2 className="text-3xl sm:text-4xl leading-tight mb-8">A record of community engagement since 2015.</h2>
          <div className="space-y-6 text-ivory/85 leading-relaxed">
            <p>{org.shortName}&apos;s documented history includes community organisation and mobilisation activities under the earlier name {org.formerName}.</p>
            <p>Historical meeting records from 2015 document discussions about organisational registration, community participation and a ramp campaign in Nyamiyaga.</p>
            <p>In 2022, the organisation&apos;s general meeting records documented its registration as a Community Based Organisation, membership discussions, organisational administration and plans for strengthening its institutional operations.</p>
            <p>Today, {org.shortName}&apos;s registered objectives provide the foundation for its development focus.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Mission and Vision</p>
          <div className="grid gap-12 md:grid-cols-2 mt-8">
            <div className="border-t-2 border-emerald pt-6">
              <h3 className="text-2xl text-forest">Our Mission</h3>
              <p className="mt-4 text-charcoal/80 leading-relaxed">To promote inclusive and sustainable community development through environmental conservation, disability inclusion, health awareness, nutrition, education and community empowerment.</p>
              <p className="mt-4 text-xs text-charcoal/60 italic">Proposed mission statement — subject to formal organisational approval.</p>
            </div>
            <div className="border-t-2 border-emerald pt-6">
              <h3 className="text-2xl text-forest">Our Vision</h3>
              <p className="mt-4 text-charcoal/80 leading-relaxed">A healthy, inclusive and sustainable society in which communities are empowered, persons with disabilities participate fully and the environment is protected for future generations.</p>
              <p className="mt-4 text-xs text-charcoal/60 italic">Proposed vision statement — subject to formal organisational approval.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 bg-ivory">
        <div className="container-editorial">
          <p className="eyebrow-light">Our Core Values</p>
          <h2 className="section-title">The principles that guide our work.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-xl text-forest">{v.title}</h3>
                <p className="mt-3 text-charcoal/80 leading-relaxed text-sm">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-forest text-ivory text-center">
        <div className="container-editorial">
          <p className="text-ivory/85 max-w-2xl mx-auto">Our purpose is to encourage sustainable community development through initiatives that recognise human dignity, strengthen participation, promote environmental responsibility and improve community wellbeing.</p>
        </div>
      </section>
    </>
  );
}