import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { solutions } from "@/content/solutions";
import { audiences, company } from "@/content/site";
import { vehicleCategories } from "@/content/vehicles";
import { usePageMeta } from "@/lib/page-meta";

const visionPoints = [
  ["Sourcing", "International vehicle sourcing and procurement coordination."],
  ["Support", "Maintenance partnerships and spare-parts availability."],
  ["Infrastructure", "Charging infrastructure that makes electric mobility practical."],
] as const;

export function HomePage() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string>(solutions[0].id);
  usePageMeta(
    "Clover Green Power | Electric Mobility Solutions in Nigeria",
    "Clover Green Power connects global electric-vehicle technology with Nigeria through EV procurement, fleet electrification, maintenance partnerships and charging infrastructure opportunities.",
  );

  return (
    <>
      <section className="bg-forest-deep text-white">
        <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="flex flex-col justify-between px-5 py-12 md:px-8 md:py-16 lg:px-12">
            <div className="max-w-xl">
              <motion.p
                className="text-sm font-semibold text-white/70"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {company.statement}
              </motion.p>
              <motion.h1
                className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                Driving the Next Generation of Mobility.
              </motion.h1>
              <motion.p
                className="mt-6 text-lg leading-relaxed text-white/80"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
              >
                We connect global electric-vehicle innovation with the evolving transportation needs of Nigeria and Africa through vehicle procurement, fleet electrification, technical support and clean-energy infrastructure solutions.
              </motion.p>
              <motion.div
                className="mt-8 flex flex-wrap gap-3"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
              >
                <ButtonLink href="/solutions" variant="light">
                  Explore Our Solutions
                </ButtonLink>
                <ButtonLink href="/partnerships" variant="line">
                  Partner With Us
                </ButtonLink>
              </motion.div>
            </div>
            <a href="#introduction" className="group mt-12 inline-flex items-center gap-2 text-sm text-white/70">
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="h-4 w-4" />
              </motion.span>
              Scroll
            </a>
          </div>
          <div className="relative min-h-72 overflow-hidden lg:min-h-full">
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              <Photo
                src="/images/street-charge.jpg"
                alt="An electric car charging at the kerb on a city street."
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="introduction" className="scroll-mt-20 border-b border-line">
        <Container className="grid gap-10 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl md:leading-tight">
              A New Direction for Electric Mobility.
            </h2>
          </Reveal>
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Transportation is evolving, and electric mobility is becoming an increasingly important part of the future of global transportation.
              </p>
              <p>At Clover Green Power, we believe Nigeria should be an active participant in this transition.</p>
              <p>
                We are an emerging electric-mobility solutions company focused on connecting international automotive technology and manufacturers with practical opportunities across the Nigerian market.
              </p>
              <p>
                Through strategic manufacturer relationships, vehicle sourcing, institutional engagement and infrastructure development, we aim to make electric mobility more accessible, commercially viable and sustainable.
              </p>
              <p>
                Our ambition extends beyond supplying vehicles. We are working towards a broader mobility ecosystem that supports vehicles throughout their operational lifecycle.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="solutions-heading">
        <Container className="py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald">Our Solutions</p>
            <h2 id="solutions-heading" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Comprehensive Solutions for a Changing Mobility Landscape.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              We approach electric mobility as more than a vehicle acquisition decision. It requires the right vehicles, dependable technical support, accessible spare parts and appropriate charging infrastructure.
            </p>
            <p className="mt-3 leading-relaxed text-muted">Our business is focused on bringing these elements together.</p>
          </div>
          <div className="mt-12 border-y border-line">
            {solutions.map((solution) => {
              const expanded = open === solution.id;
              const image = "image" in solution ? solution.image : undefined;
              return (
                <div key={solution.id} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    className="grid w-full gap-4 py-6 text-left md:grid-cols-[5rem_1fr_auto] md:items-center"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? "" : solution.id)}
                  >
                    <span className="text-sm font-semibold text-emerald">{solution.index}</span>
                    <span>
                      <span className="block text-2xl font-semibold tracking-tight text-ink">{solution.title}</span>
                      <span className="mt-2 block max-w-xl leading-relaxed text-muted">{solution.summary}</span>
                    </span>
                    <span className="text-sm font-semibold text-forest">{expanded ? "Close" : "Open"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-8 md:grid-cols-[5rem_1fr_16rem]">
                          <span className="hidden md:block" />
                          <div>
                            <p className="leading-relaxed text-muted">{solution.lede}</p>
                            <Link
                              to={`/solutions#${solution.id}`}
                              className="mt-4 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
                            >
                              Read the full approach
                            </Link>
                          </div>
                          {image ? (
                            <span className="relative hidden h-28 overflow-hidden bg-paper md:block">
                              <Photo src={image} alt="" className="absolute inset-0" />
                            </span>
                          ) : (
                            <span className="hidden md:block" />
                          )}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper" aria-labelledby="vehicles-heading">
        <Container className="py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald">Vehicle Categories</p>
            <h2 id="vehicles-heading" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Electric Mobility for Different Needs.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Different organisations have different transportation requirements. Our vehicle sourcing focus covers three important categories.
            </p>
          </div>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {vehicleCategories.map((category, index) => (
              <Link key={category.id} to={`/vehicles#${category.id}`} className="lift group bg-white p-6 md:p-8">
                <p className="text-sm font-semibold text-emerald transition-transform group-hover:translate-x-1">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{category.label}</h3>
                <p className="mt-3 leading-relaxed text-muted">{category.duty}</p>
              </Link>
            ))}
          </div>
          <ButtonLink href="/vehicles" variant="solid" className="mt-8">
            Explore Vehicle Categories
          </ButtonLink>
        </Container>
      </section>

      <section className="bg-forest text-white">
        <Container className="py-20 md:py-28">
          <Reveal>
            <p className="text-sm font-semibold text-white/60">Our Vision</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.08]">
              Beyond Vehicle Supply. Building an Electric Mobility Ecosystem.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/75">
              <p>We see an opportunity to contribute to the development of a more complete electric-mobility ecosystem in Nigeria.</p>
              <p>
                This means looking beyond the initial purchase of an electric vehicle and considering what makes electric mobility sustainable over time.
              </p>
              <p>
                From international vehicle sourcing and procurement coordination to maintenance partnerships, spare-parts availability and charging infrastructure, our long-term vision is to help develop the supporting systems that make electric mobility practical.
              </p>
              <p>
                We believe that the future of transportation should also create opportunities for local enterprise, technical development and economic participation.
              </p>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {visionPoints.map(([title, text], index) => (
              <motion.li
                key={title}
                className="border-t border-white/20 pt-5"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : index * 0.08 }}
              >
                <p className="text-sm font-semibold text-white/60">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{text}</p>
              </motion.li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="institutions-heading">
        <Container className="grid gap-12 py-20 md:grid-cols-[1fr_1fr] md:py-28">
          <div>
            <p className="text-sm font-semibold text-emerald">Government & Institutional Solutions</p>
            <h2 id="institutions-heading" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Supporting the Future of Public-Sector Mobility.
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              <p>
                Government institutions and public-sector organisations have an important role to play in the adoption of sustainable transportation.
              </p>
              <p>
                Clover Green Power is interested in working with state and federal institutions, ministries, departments, agencies and public-sector fleet operators to explore suitable electric-vehicle procurement and deployment opportunities.
              </p>
              <p>
                Our approach considers more than vehicle acquisition. We recognise the importance of vehicle suitability, charging requirements, maintenance arrangements, spare-parts access and long-term operational costs.
              </p>
              <p>
                We are particularly interested in opportunities to contribute to the continued development of electric mobility in Cross River State and other parts of Nigeria.
              </p>
            </div>
            <ButtonLink href="/government" variant="line-dark" className="mt-8">
              Explore Institutional Solutions
            </ButtonLink>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {audiences.map((audience) => (
              <li key={audience} className="py-3.5 text-base transition-colors hover:bg-paper hover:px-3">
                {audience}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line bg-paper">
        <Container className="py-20 md:py-28">
          <p className="text-sm font-semibold text-emerald">Partnerships</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            Global Connections. Local Opportunities.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted">
            <p>
              The development of electric mobility requires collaboration across manufacturers, technology providers, infrastructure partners and local institutions.
            </p>
            <p>
              Clover Green Power is building commercial relationships and engagement channels with international automotive manufacturers and suppliers, particularly within China's expanding electric-vehicle industry.
            </p>
            <p>
              We believe that connecting international technology with local market opportunities can create lasting commercial and developmental value.
            </p>
          </div>
          <ButtonLink href="/partnerships" className="mt-8">
            Become a Partner
          </ButtonLink>
        </Container>
      </section>

      <section>
        <Container className="py-20 md:py-28">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.08]">
            The Future of Mobility Is an Opportunity We Can Build Together.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            We are committed to exploring practical opportunities that bring electric-vehicle technology, infrastructure and local economic development closer together.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Whether you represent a government institution, an automotive manufacturer, a business or an infrastructure organisation, we welcome meaningful conversations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Contact Our Team</ButtonLink>
            <ButtonLink href="/contact?category=Manufacturer+Partnerships" variant="line-dark">
              Discuss a Partnership
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
