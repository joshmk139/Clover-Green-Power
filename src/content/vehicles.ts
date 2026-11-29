export const vehicleCategories = [
  {
    id: "suv",
    label: "Electric SUVs",
    duty: "Modern electric SUVs for executive transportation, institutional mobility and everyday use.",
    heading: "Comfort, Versatility and Modern Electric Performance.",
    body: "Electric SUVs offer a combination of passenger comfort, practical space and modern electric-vehicle technology. We focus on sourcing suitable electric SUV models for executive transportation, corporate fleets, institutional use and individual mobility.",
    enquire: "Enquire About Electric SUVs",
  },
  {
    id: "pickup",
    label: "Electric Pickup Trucks",
    duty: "Electric utility vehicles suited to selected operational, commercial, agricultural and field-based applications.",
    heading: "Utility Meets the Future of Transportation.",
    body: "Electric pickup trucks present an opportunity to explore new approaches to commercial and operational transportation. Depending on the model and application, they may be suitable for selected agricultural, logistics, utility and field-based operations. We are interested in sourcing models that meet the specific requirements of commercial and institutional users.",
    enquire: "Enquire About Electric Pickup Trucks",
  },
  {
    id: "sedan",
    label: "Electric Sedans",
    duty: "Efficient electric passenger vehicles for administrative fleets, corporate transportation and urban mobility.",
    heading: "Efficient Mobility for Modern Environments.",
    body: "Electric sedans provide an alternative for passenger transportation, administrative fleets and urban mobility. We focus on identifying suitable models based on range, charging requirements, passenger comfort, safety and intended operating conditions.",
    enquire: "Enquire About Electric Sedans",
  },
] as const;

export type VehicleCategory = (typeof vehicleCategories)[number]["id"];

export type VehicleSpec = {
  label: string;
  value: string;
};

export type Vehicle = {
  slug: string;
  manufacturer: string;
  model: string;
  category: VehicleCategory;
  summary: string;
  image: string;
  imageAlt: string;
  specs: VehicleSpec[];
  source?: {
    label: string;
    href: string;
  };
};

/**
 * Add a model only after its specification has been read from the
 * manufacturer's own documentation. Put the image in public/images/vehicles
 * and set `source` to that document whenever `specs` is not empty.
 *
 * Example:
 * {
 *   slug: "manufacturer-model",
 *   manufacturer: "Manufacturer",
 *   model: "Model",
 *   category: "suv",
 *   summary: "Why this model is being considered.",
 *   image: "/images/vehicles/manufacturer-model.jpg",
 *   imageAlt: "Describe the photograph.",
 *   specs: [{ label: "Battery", value: "Copied from the manufacturer page" }],
 *   source: { label: "Manufacturer specification page", href: "https://example.com/spec" },
 * }
 */
export const vehicles: Vehicle[] = [];

const slugs = new Set<string>();

for (const vehicle of vehicles) {
  if (slugs.has(vehicle.slug)) {
    throw new Error(`Duplicate vehicle slug: ${vehicle.slug}`);
  }
  slugs.add(vehicle.slug);
  if (!vehicle.image.startsWith("/images/")) {
    throw new Error(`${vehicle.slug} must use a local image under /images/.`);
  }
  if (vehicle.specs.length > 0 && !vehicle.source?.href) {
    throw new Error(`${vehicle.slug} has specifications without a manufacturer source.`);
  }
}

export function getVehicle(slug: string) {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function categoryLabel(id: VehicleCategory) {
  return vehicleCategories.find((category) => category.id === id)?.label ?? id;
}

export function procurementHref(slug?: string) {
  const params = new URLSearchParams({ category: "Vehicle Procurement" });
  if (slug) params.set("model", slug);
  return `/contact?${params.toString()}`;
}

export function categoryEnquiryHref(id: VehicleCategory) {
  const category = vehicleCategories.find((item) => item.id === id);
  const params = new URLSearchParams({ category: "Vehicle Procurement" });
  if (category) params.set("interest", category.label);
  return `/contact?${params.toString()}`;
}
