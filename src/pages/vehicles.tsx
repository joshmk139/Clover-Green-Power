import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { VehicleCatalogue } from "@/components/vehicle-catalogue";
import { categoryEnquiryHref, vehicleCategories } from "@/content/vehicles";
import { usePageMeta } from "@/lib/page-meta";

export default function VehiclesPage() {
  usePageMeta(
    "Electric SUVs, Pickup Trucks & Sedans | Clover Green Power",
    "Clover Green Power is interested in facilitating access to electric SUVs, pickup trucks and sedans for passenger, commercial and institutional use in Nigeria.",
  );
  return (
    <>
      <PageHeader
        kicker="Vehicles"
        title="Explore Electric Mobility."
        lede="Discover the possibilities of modern electric transportation through our vehicle sourcing focus. Clover Green Power is interested in facilitating access to electric vehicles suited to different passenger, commercial and institutional requirements."
      />

      {vehicleCategories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-24 border-b border-line ${index % 2 === 1 ? "bg-paper" : "bg-white"}`}
        >
          <Container className="py-16 md:py-24">
            <p className="text-sm font-semibold text-emerald">0{index + 1}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">{category.label}</h2>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">{category.heading}</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{category.body}</p>
            <ButtonLink href={categoryEnquiryHref(category.id)} variant={index % 2 === 1 ? "solid" : "line-dark"} className="mt-8">
              {category.enquire}
            </ButtonLink>
          </Container>
        </section>
      ))}

      <section className="border-b border-line" aria-labelledby="listings-heading">
        <Container className="py-16 md:py-24">
          <h2 id="listings-heading" className="text-3xl font-semibold tracking-tight">
            Published models
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            A model is listed here only after its specification has been checked against the manufacturer's own documentation. Prices, ranges, warranty terms and delivery commitments are not estimated.
          </p>
          <div className="mt-8">
            <VehicleCatalogue />
          </div>
        </Container>
      </section>

      <section className="bg-forest text-white">
        <Container className="py-16 md:py-24">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">Looking for a Specific Electric Vehicle?</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Tell us the vehicle category, preferred manufacturer, intended use and any important specifications. Our team can explore suitable sourcing options and provide further information based on verified supplier and manufacturer details.
          </p>
          <ButtonLink href="/contact?category=Vehicle+Procurement" variant="light" className="mt-8">
            Submit a Vehicle Enquiry
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
