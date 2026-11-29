import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { manufacturerInterests, partnershipOpportunities } from "@/content/site";
import { usePageMeta } from "@/lib/page-meta";

export function PartnershipsPage() {
  usePageMeta(
    "Electric Vehicle Manufacturer & Infrastructure Partnerships | Clover Green Power",
    "Clover Green Power is interested in commercial relationships with manufacturers, suppliers, technology providers and infrastructure developers for the Nigerian electric-mobility market.",
  );

  return (
    <>
      <PageHeader
        kicker="Partnerships"
        title="Building Global Relationships. Creating Local Opportunities."
        lede="The future of electric mobility will be shaped by collaboration between manufacturers, suppliers, technology providers, infrastructure developers and local market participants. Clover Green Power is interested in building meaningful commercial relationships that support the development of electric mobility in Nigeria."
      />

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Connecting with International Automotive Innovation.</h2>
          </div>
          <div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>China has become an important centre of electric-vehicle manufacturing and automotive technology.</p>
              <p>
                Clover Green Power is developing relationships and engagement channels within this market to explore vehicle sourcing, procurement opportunities, technical cooperation and long-term commercial arrangements.
              </p>
              <p>
                We are interested in establishing relationships that create value for both international manufacturers and the Nigerian market. Nothing on this page is a signed partnership, distribution right or manufacturer authorisation.
              </p>
            </div>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {manufacturerInterests.map((item) => (
                <li key={item} className="py-3.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper">
        <Container className="py-16 md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Partnership Opportunities</h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {partnershipOpportunities.map((item) => (
              <div key={item.name} className="grid gap-2 py-5 md:grid-cols-[18rem_1fr] md:gap-8">
                <dt className="font-semibold">{item.name}</dt>
                <dd className="leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-forest text-white">
        <Container className="py-16 md:py-24">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl md:leading-tight">
            Let's Build Something Meaningful.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            We welcome conversations with organisations interested in exploring the Nigerian electric-mobility market.
          </p>
          <ButtonLink href="/contact?category=Manufacturer+Partnerships" variant="light" className="mt-8">
            Discuss a Partnership
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
