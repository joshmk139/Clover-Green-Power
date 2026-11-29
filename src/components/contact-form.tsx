"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { buttonClass } from "@/components/button";
import { company } from "@/content/site";
import { getVehicle } from "@/content/vehicles";
import {
  contactSchema,
  enquiryCategories,
  fieldErrorMap,
  isEnquiryCategory,
  type EnquiryCategory,
} from "@/lib/contact-schema";

type Status = "idle" | "opened";

const emptyErrors: Record<string, string> = {};

export function ContactForm() {
  const [params] = useSearchParams();
  const categoryParam = params.get("category") ?? "";
  const model = params.get("model") ?? "";
  const interest = (params.get("interest") ?? "").slice(0, 80);
  const vehicle = model ? getVehicle(model) : undefined;

  const initialCategory: EnquiryCategory | "" = isEnquiryCategory(categoryParam) ? categoryParam : "";
  const initialSubject = vehicle
    ? `${vehicle.manufacturer} ${vehicle.model}`
    : interest
      ? interest
      : "";
  const initialMessage = vehicle
    ? `I would like to discuss procurement of the ${vehicle.manufacturer} ${vehicle.model}.`
    : interest
      ? `I would like to enquire about ${interest}.`
      : "";

  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState<EnquiryCategory | "">(initialCategory);
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState(initialMessage);
  const [fax, setFax] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>(emptyErrors);
  const [status, setStatus] = useState<Status>("idle");

  const described = useMemo(() => vehicle, [vehicle]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload = { name, organisation, email, telephone, country, category, subject, message, fax };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(fieldErrorMap(parsed.error));
      setStatus("idle");
      return;
    }

    if (parsed.data.fax) return;

    setErrors(emptyErrors);
    const lines = [
      `Name: ${parsed.data.name}`,
      parsed.data.organisation ? `Organisation: ${parsed.data.organisation}` : "",
      `Email: ${parsed.data.email}`,
      `Telephone: ${parsed.data.telephone}`,
      `Country: ${parsed.data.country}`,
      `Enquiry type: ${parsed.data.category}`,
      "",
      parsed.data.message,
    ].filter((line) => line !== "");
    const mailSubject = `${parsed.data.category}: ${parsed.data.subject}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus("opened");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <div className="hp" inert aria-hidden="true">
        <label htmlFor="fax">Fax</label>
        <input
          id="fax"
          name="fax"
          tabIndex={-1}
          autoComplete="off"
          value={fax}
          onChange={(event) => setFax(event.target.value)}
        />
      </div>

      {described ? (
        <p className="text-sm leading-relaxed text-muted">
          This note starts from the {described.manufacturer} {described.model}. Edit it before you send.
        </p>
      ) : null}

      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass(errors.name)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>

      <Field id="organisation" label="Organisation / Company" error={errors.organisation} optional>
        <input
          id="organisation"
          name="organisation"
          autoComplete="organization"
          value={organisation}
          onChange={(event) => setOrganisation(event.target.value)}
          className={inputClass(errors.organisation)}
          aria-invalid={Boolean(errors.organisation)}
          aria-describedby={errors.organisation ? "organisation-error" : undefined}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label="Business email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass(errors.email)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>
        <Field id="telephone" label="Telephone number" error={errors.telephone}>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            value={telephone}
            onChange={(event) => setTelephone(event.target.value)}
            className={inputClass(errors.telephone)}
            aria-invalid={Boolean(errors.telephone)}
            aria-describedby={errors.telephone ? "telephone-error" : undefined}
          />
        </Field>
      </div>

      <Field id="country" label="Country" error={errors.country}>
        <input
          id="country"
          name="country"
          autoComplete="country-name"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          className={inputClass(errors.country)}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={errors.country ? "country-error" : undefined}
        />
      </Field>

      <Field id="category" label="Enquiry type" error={errors.category}>
        <select
          id="category"
          name="category"
          value={category}
          onChange={(event) => setCategory(event.target.value as EnquiryCategory | "")}
          className={inputClass(errors.category)}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
        >
          <option value="">Select a category</option>
          {enquiryCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </Field>

      <Field id="subject" label="Subject" error={errors.subject}>
        <input
          id="subject"
          name="subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className={inputClass(errors.subject)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={4000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={inputClass(errors.message)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      {status === "opened" ? (
        <p role="status" className="border border-line bg-paper px-3 py-2 text-sm leading-relaxed text-ink">
          Your email app should open a message to {company.email}. If it does not, send the same note
          there. This site does not store the form, and it will not say the message was delivered.
        </p>
      ) : null}

      <button type="submit" className={buttonClass("solid")}>
        Send Enquiry
      </button>
      <p className="text-sm leading-relaxed text-muted">
        Sending opens your email app with this note addressed to {company.email}. The form stays
        filled in.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-[2px] border bg-white px-3 py-2.5 text-base text-ink outline-none ${
    error ? "border-danger" : "border-line focus:border-forest"
  }`;
}
