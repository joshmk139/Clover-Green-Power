import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { company } from "@/content/site";
import { usePageMeta } from "@/lib/page-meta";

export default function ContactPage() {
  usePageMeta(
    "Contact Clover Green Power | Electric Mobility Partnerships",
    "Contact Clover Green Power about electric-vehicle procurement, institutional fleet solutions, manufacturer partnerships or charging infrastructure.",
  );
  return (
    <>
      <PageHeader
        kicker="Contact Us"
        title="Let's Start a Conversation."
        lede="Whether you are exploring electric-vehicle procurement, institutional fleet solutions, manufacturer partnerships or charging infrastructure, we would like to hear from you. Tell us what you have in mind, and our team will be glad to explore the opportunity."
      />
      <section>
        <Container className="grid gap-12 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Contact Information</h2>
            <p className="mt-4 font-semibold">{company.name}</p>
            <p className="mt-1 text-muted">{company.location}</p>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-sm font-semibold">Email</dt>
                <dd className="mt-1 leading-relaxed">
                  <a className="text-forest underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold">Telephone</dt>
                <dd className="mt-1 leading-relaxed text-muted">Official business telephone is not published yet.</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold">Office address</dt>
                <dd className="mt-1 leading-relaxed text-muted">
                  A registered or business address is not published yet.
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">How Can We Work Together?</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Provide a few details about your enquiry. Whether you represent an organisation, a manufacturer, a supplier or are exploring an individual vehicle purchase, we welcome your message.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
