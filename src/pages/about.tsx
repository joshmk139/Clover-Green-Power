import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { approach, values } from "@/content/site";
import { usePageMeta } from "@/lib/page-meta";

export default function AboutPage() {
  usePageMeta(
    "About Clover Green Power | Advancing Electric Mobility in Africa",
    "Clover Green Power is an emerging Nigerian electric-mobility solutions company focused on the sourcing, supply and long-term support of electric vehicles and related infrastructure.",
  );
  return (
    <>
      <PageHeader
        kicker="About Us"
        title="Connecting Global Innovation to Local Mobility."
        lede="Clover Green Power is an emerging Nigerian electric-mobility solutions company focused on the sourcing, supply and long-term support of electric vehicles and related infrastructure. We are building a business around the opportunities created by the global transition towards electric transportation, with a particular focus on the needs and potential of the Nigerian market."
      />

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">A Nigerian Company with a Global Mobility Outlook.</h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>
              The future of transportation presents an important opportunity for Nigeria to embrace new automotive technologies, develop local technical capabilities and explore more sustainable transportation systems.
            </p>
            <p>Clover Green Power was established around this opportunity.</p>
            <p>
              Our focus is to connect international electric-vehicle manufacturers and suppliers with Nigerian institutions, businesses and individuals seeking modern transportation solutions.
            </p>
            <p>
              We are developing relationships across the international automotive supply chain while exploring opportunities in vehicle procurement, fleet electrification, technical support, spare-parts sourcing and charging infrastructure.
            </p>
            <p>
              We approach this market with a long-term perspective: the successful adoption of electric vehicles requires more than access to the vehicles themselves. It requires the development of a dependable support ecosystem.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-forest text-white">
        <Container className="grid gap-12 py-16 md:grid-cols-2 md:py-24">
          <blockquote>
            <p className="text-sm font-semibold text-white/60">Our Vision</p>
            <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              To become a trusted contributor to Africa's transition towards accessible, sustainable and technologically advanced mobility.
            </p>
          </blockquote>
          <blockquote>
            <p className="text-sm font-semibold text-white/60">Our Mission</p>
            <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              To connect global electric-vehicle innovation with practical local solutions through responsible vehicle sourcing, strategic partnerships, technical support and infrastructure development.
            </p>
          </blockquote>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Mobility Should Create More Than Movement.</h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>We believe that the transition to electric mobility presents opportunities beyond transportation.</p>
            <p>
              It can create opportunities for new businesses, technical skills, infrastructure investment, international cooperation and local economic development.
            </p>
            <p>
              Our philosophy is to approach electric mobility as a complete ecosystem, considering the vehicles, the people who operate them, the infrastructure that supports them and the commercial relationships that sustain them.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper">
        <Container className="py-16 md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Our Core Values</h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {values.map((value) => (
              <div key={value.name} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr] md:gap-8">
                <dt className="font-semibold">{value.name}</dt>
                <dd className="leading-relaxed text-muted">{value.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section>
        <Container className="grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Our Approach</h2>
            <p className="mt-4 leading-relaxed text-muted">We approach every opportunity through four principles.</p>
          </div>
          <ol className="space-y-6">
            {approach.map((item, index) => (
              <li key={item.name} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-line pt-5">
                <span className="text-sm font-semibold text-emerald">0{index + 1}</span>
                <span>
                  <span className="font-semibold">{item.name}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
