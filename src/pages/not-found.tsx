import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { usePageMeta } from "@/lib/page-meta";

export function NotFoundPage() {
  usePageMeta("Page not found — Clover Green Power", "This page is not on the Clover Green Power site.");
  return (
    <Container className="py-24">
      <p className="text-sm font-semibold text-emerald">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page is not on the site.</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">
        The address may be wrong, or the page has not been published.
      </p>
      <ButtonLink href="/" className="mt-8">
        Back to the homepage
      </ButtonLink>
    </Container>
  );
}
