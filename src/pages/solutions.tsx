import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { solutions } from "@/content/solutions";
import { procurementHref } from "@/content/vehicles";
import { usePageMeta } from "@/lib/page-meta";

export default function SolutionsPage() {
  const [active, setActive] = useState<string>(solutions[0].id);
  usePageMeta(
    "Electric Vehicle Procurement & Fleet Solutions | Clover Green Power",
    "From vehicle procurement to infrastructure development, Clover Green Power is focused on the essential components required to support the adoption of electric mobility in Nigeria.",
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const solution of solutions) {
      const element = document.getElementById(solution.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHeader
        kicker="Our Solutions"
        title="Electric Mobility Solutions Designed Around Real-World Needs."
        lede="From vehicle procurement to infrastructure development, Clover Green Power is focused on the essential components required to support the adoption of electric mobility in Nigeria."
      />
      <nav className="sticky top-16 z-30 border-b border-line bg-white" aria-label="Solutions on this page">
        <Container className="flex gap-5 overflow-x-auto py-3">
          {solutions.map((solution) => (
            <a
              key={solution.id}
              href={`#${solution.id}`}
              aria-current={active === solution.id ? "true" : undefined}
              className={`shrink-0 text-sm font-semibold transition-colors ${
                active === solution.id ? "text-forest" : "text-muted hover:text-ink"
              }`}
            >
              {solution.index} {solution.title}
            </a>
          ))}
        </Container>
      </nav>
      {solutions.map((solution, index) => {
        const image = "image" in solution ? solution.image : undefined;
        const imageAlt = "imageAlt" in solution ? solution.imageAlt : "";
        return (
          <section
            key={solution.id}
            id={solution.id}
            className={`scroll-mt-20 border-b border-line ${index % 2 === 1 ? "bg-paper" : "bg-white"}`}
          >
            <Container className="grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24">
              <Reveal>
              <div>
                <p className="text-sm font-semibold text-emerald">{solution.index}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{solution.pageTitle}</h2>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{solution.heading}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{solution.lede}</p>
              </div>
              </Reveal>
              <div>
                <div className="space-y-4 leading-relaxed text-muted">
                  {solution.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ul className="mt-6 space-y-2 border-t border-line pt-6">
                  {solution.points.map((point) => (
                    <li key={point} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
                {image ? (
                  <figure className="mt-8">
                    <div className="group relative aspect-[16/10] overflow-hidden bg-forest-deep">
                      <Photo src={image} alt={imageAlt || ""} className="absolute inset-0 transition duration-500 group-hover:scale-105" />
                    </div>
                    <figcaption className="mt-2 text-sm text-muted">
                      Illustrative photograph. Not a Clover Green Power facility or vehicle.
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </Container>
          </section>
        );
      })}
      <section className="bg-forest text-white">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-14">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight">
            Tell us which part of the work you want to explore.
          </h2>
          <ButtonLink href={procurementHref()} variant="light">
            Contact Our Team
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
