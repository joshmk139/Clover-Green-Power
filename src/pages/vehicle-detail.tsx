import { Link, useParams } from "react-router-dom";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Photo } from "@/components/photo";
import { categoryLabel, getVehicle, procurementHref } from "@/content/vehicles";
import { usePageMeta } from "@/lib/page-meta";
import { NotFoundPage } from "@/pages/not-found";

export function VehicleDetailPage() {
  const { slug = "" } = useParams();
  const vehicle = getVehicle(slug);
  usePageMeta(
    vehicle ? `${vehicle.manufacturer} ${vehicle.model} — Clover Green Power` : "Vehicle — Clover Green Power",
    vehicle?.summary ?? "This vehicle is not published.",
  );

  if (!vehicle) return <NotFoundPage />;

  return (
    <article>
      <header className="border-b border-line bg-paper">
        <Container className="py-12 md:py-16">
          <p className="text-sm font-semibold text-emerald">
            <Link to="/vehicles" className="hover:underline">
              Vehicles
            </Link>
            <span aria-hidden="true"> / </span>
            {categoryLabel(vehicle.category)}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {vehicle.manufacturer} {vehicle.model}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{vehicle.summary}</p>
        </Container>
      </header>

      <Container className="grid gap-12 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
          <Photo src={vehicle.image} alt={vehicle.imageAlt} priority className="absolute inset-0" />
        </div>
        <div>
          <dl className="grid grid-cols-2 gap-4 border-b border-line pb-6 text-sm">
            <div>
              <dt className="text-muted">Manufacturer</dt>
              <dd className="mt-1 font-semibold">{vehicle.manufacturer}</dd>
            </div>
            <div>
              <dt className="text-muted">Category</dt>
              <dd className="mt-1 font-semibold">{categoryLabel(vehicle.category)}</dd>
            </div>
          </dl>

          {vehicle.specs.length > 0 ? (
            <>
              <table className="mt-6 w-full text-left">
                <caption className="sr-only">Published specifications</caption>
                <tbody>
                  {vehicle.specs.map((spec) => (
                    <tr key={spec.label} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-medium">
                        {spec.label}
                      </th>
                      <td className="py-3 text-muted">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {vehicle.source ? (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Specifications are taken from{" "}
                  <a href={vehicle.source.href} className="text-forest underline underline-offset-4" rel="noreferrer">
                    {vehicle.source.label}
                  </a>
                  . Clover Green Power has not independently certified them.
                </p>
              ) : null}
            </>
          ) : (
            <p className="mt-6 leading-relaxed text-muted">
              No specifications are published for this model yet. Battery capacity, range, charging, passenger capacity, motor performance, dimensions, safety features and warranty are added only from the manufacturer’s documentation.
            </p>
          )}

          <ButtonLink href={procurementHref(vehicle.slug)} className="mt-8">
            Enquire about this vehicle
          </ButtonLink>
        </div>
      </Container>
    </article>
  );
}
