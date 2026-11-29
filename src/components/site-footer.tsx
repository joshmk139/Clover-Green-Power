import { Link } from "react-router-dom";
import { Container } from "@/components/container";
import { Mark } from "@/components/mark";
import { company, footerPages } from "@/content/site";
import { solutions as solutionList } from "@/content/solutions";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Mark />
            <p className="font-semibold">{company.name}</p>
          </div>
          <p className="mt-4 text-sm font-medium leading-relaxed text-white/90">{company.statement}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{company.summary}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            {footerPages.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Our Solutions</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            {solutionList
              .filter((item) => item.id !== "partnerships")
              .map((item) => (
                <li key={item.id}>
                  <Link to={`/solutions#${item.id}`} className="transition-colors hover:text-white">
                    {item.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contact</p>
          <p className="mt-3 text-sm text-white/75">{company.location}</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-3 inline-flex text-sm text-white/75 underline-offset-4 hover:text-white hover:underline"
          >
            {company.email}
          </a>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Telephone and office address are not published yet.
          </p>
          <Link to="/contact" className="mt-3 inline-flex text-sm font-semibold text-white underline-offset-4 hover:underline">
            Contact Us
          </Link>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-sm leading-relaxed text-white/60">
          <p>© 2026 Clover Green Power. All Rights Reserved.</p>
          <p className="mt-2">Building connections for the future of electric mobility.</p>
          <p className="mt-2">
            {company.name} is an emerging company. A partnership, supply agreement, manufacturer authorisation or public appointment is stated only when it exists in writing. Photographs are illustrative and are not vehicles supplied by the company.
          </p>
        </Container>
      </div>
    </footer>
  );
}
