import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { buttonClass } from "@/components/button";
import { Photo } from "@/components/photo";
import {
  categoryLabel,
  procurementHref,
  vehicleCategories,
  vehicles,
  type VehicleCategory,
} from "@/content/vehicles";

type Filter = "all" | VehicleCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...vehicleCategories.map((category) => ({ id: category.id, label: category.label })),
];

export function VehicleCatalogue() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();
  const listed = filter === "all" ? vehicles : vehicles.filter((vehicle) => vehicle.category === filter);
  const emptyHeading =
    filter === "all" ? "No models are published yet." : `No ${categoryLabel(filter)} are published yet.`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by vehicle category">
        {filters.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item.id)}
              className={`min-h-10 rounded-[2px] border px-3 text-sm font-semibold ${
                selected ? "border-forest bg-forest text-white" : "border-line bg-white text-ink hover:border-forest"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
      {listed.length === 0 ? (
        <div className="mt-8 border border-line bg-paper px-5 py-8">
          <h3 className="text-xl font-semibold tracking-tight">{emptyHeading}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            A model is added only after its specification has been checked against the
            manufacturer’s own documentation. Until then, procurement is a conversation, not a
            price list.
          </p>
          <Link to={procurementHref()} className={`${buttonClass("solid")} mt-6`}>
            Submit a Vehicle Enquiry
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listed.map((vehicle) => (
            <li key={vehicle.slug} className="flex flex-col border border-line">
              <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                <Photo src={vehicle.image} alt={vehicle.imageAlt} className="absolute inset-0 transition duration-500 hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-muted">{categoryLabel(vehicle.category)}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight">
                  {vehicle.manufacturer} {vehicle.model}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{vehicle.summary}</p>
                <p className="mt-3 text-sm text-ink">
                  {vehicle.specs.length > 0
                    ? `${vehicle.specs.length} published specification${vehicle.specs.length === 1 ? "" : "s"}`
                    : "Specifications awaiting manufacturer documentation."}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to={`/vehicles/${vehicle.slug}`} className={buttonClass("line-dark")}>
                    View vehicle
                  </Link>
                  <Link to={procurementHref(vehicle.slug)} className={buttonClass("solid")}>
                    Enquire
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
