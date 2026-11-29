import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { usePageMeta } from "@/lib/page-meta";

const uses = [
  {
    name: "Executive & Administrative Transportation",
    text: "Electric SUVs and sedans for suitable official and administrative transportation requirements.",
  },
  {
    name: "Operational & Utility Transportation",
    text: "Electric pickup trucks for selected field operations, inspections, utility functions and other appropriate applications.",
  },
  {
    name: "Ministry & Agency Fleets",
    text: "Vehicle procurement opportunities for ministries, departments, agencies and public-sector organisations.",
  },
  {
    name: "Commercial & Institutional Operations",
    text: "Electric-vehicle solutions for suitable government-owned and institutional commercial operations.",
  },
];

const model = [
  {
    name: "Institutional Assessment",
    text: "Understand the organisation's fleet requirements, operational patterns and transportation priorities.",
  },
  {
    name: "Vehicle Identification",
    text: "Explore appropriate electric-vehicle models and manufacturers based on the institution's requirements.",
  },
  {
    name: "Procurement Planning",
    text: "Coordinate supplier engagement, specifications, commercial information and procurement considerations.",
  },
  {
    name: "Deployment Support",
    text: "Consider delivery coordination, charging requirements and operational readiness.",
  },
  {
    name: "Long-Term Support",
    text: "Explore maintenance arrangements, technical support and spare-parts access.",
  },
];

const crossRiver = [
  "Additional electric-vehicle sourcing.",
  "Electric SUV, pickup and sedan procurement.",
  "Manufacturer engagement.",
  "Fleet support and maintenance partnerships.",
  "Spare-parts supply arrangements.",
  "Charging infrastructure opportunities.",
  "Commercial and technical partnerships.",
];

export default function GovernmentPage() {
  usePageMeta(
    "Government Fleet Electrification & EV Procurement | Clover Green Power",
    "Clover Green Power is interested in supporting Nigerian public institutions as they explore electric-vehicle procurement, fleet electrification and infrastructure. The company has not been appointed by Cross River State.",
  );
  return (
    <>
      <PageHeader
        kicker="Government & Institutional Solutions"
        title="Advancing the Future of Public-Sector Mobility."
        lede="Supporting institutions as they explore modern transportation solutions."
      />

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">A Practical Approach to Institutional Electrification.</h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Public-sector transportation plays an important role in government administration, service delivery, infrastructure operations and economic development.
            </p>
            <p>
              As electric mobility develops, government institutions have an opportunity to evaluate how suitable electric vehicles can support their transportation requirements.
            </p>
            <p>
              Clover Green Power is interested in contributing to this transition through vehicle sourcing, manufacturer engagement, fleet procurement coordination, maintenance partnerships and infrastructure development opportunities.
            </p>
            <p>Our focus is on practical, institution-specific solutions rather than a one-size-fits-all approach.</p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper">
        <Container className="py-16 md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Supporting Government Operations</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            We recognise that different public institutions have different vehicle requirements. These are sourcing interests, not appointments or completed supplies.
          </p>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {uses.map((item) => (
              <div key={item.name} className="grid gap-2 py-5 transition-colors hover:bg-white hover:px-3 md:grid-cols-[18rem_1fr] md:gap-8">
                <dt className="font-semibold">{item.name}</dt>
                <dd className="leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Our Proposed Engagement Model</h2>
          <ol className="space-y-5">
            {model.map((item, index) => (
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

      <section className="border-b border-line bg-paper">
        <Container className="py-16 md:py-24">
          <p className="text-sm font-semibold text-emerald">Cross River State</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            Contributing to a Growing Electric-Mobility Vision.
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-muted">
              <p>
                Cross River State has demonstrated interest in electric mobility through its publicly announced vehicle deployment, charging infrastructure planning and technical skills development initiatives.
              </p>
              <p>
                Clover Green Power recognises the importance of these efforts and sees opportunities for complementary private-sector participation. Those initiatives belong to the state. The company did not originate them and has not been appointed to deliver them.
              </p>
              <p>
                Our interest is to explore how international manufacturer relationships, vehicle procurement capabilities, technical partnerships and infrastructure opportunities can contribute to the continued development of the state's electric-mobility ecosystem.
              </p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {crossRiver.map((item) => (
                <li key={item} className="py-3.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 max-w-3xl space-y-4 leading-relaxed text-muted">
            <p>
              We believe that the long-term success of electric mobility depends on a coordinated ecosystem involving government, private enterprise, manufacturers, technical institutions and infrastructure providers.
            </p>
            <p>
              Clover Green Power is open to engaging with the relevant state institutions to explore areas where its proposed capabilities and commercial relationships may complement existing programmes.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 md:py-24">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">A Long-Term Opportunity</h2>
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted">
            <p>Our interest in Cross River State extends beyond individual vehicle transactions.</p>
            <p>
              We see opportunities to support a broader environment in which electric mobility can contribute to local enterprise, technical development, investment and sustainable transportation.
            </p>
            <p>We welcome opportunities for formal discussions, technical presentations and structured commercial engagement with relevant institutions.</p>
          </div>
        </Container>
      </section>

      <section className="bg-forest text-white">
        <Container className="py-16 md:py-24">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl md:leading-tight">
            Let's Explore the Possibilities Together.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Contact Clover Green Power to discuss institutional procurement, fleet electrification or infrastructure partnership opportunities.
          </p>
          <ButtonLink href="/contact?category=Government+Partnerships" variant="light" className="mt-8">
            Request an Institutional Consultation
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
