import { z } from "zod";

export const enquiryCategories = [
  "Vehicle Procurement",
  "Government Partnerships",
  "Corporate Fleet Solutions",
  "Manufacturer Partnerships",
  "Charging Infrastructure",
  "Maintenance and Technical Support",
  "General Enquiry",
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  organisation: z.string().trim().max(160, "Organisation name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  telephone: z
    .string()
    .trim()
    .min(7, "Enter a telephone number.")
    .max(40, "Telephone number is too long.")
    .regex(/^[0-9+\s()-]+$/, "Use digits, spaces, and a country code."),
  country: z.string().trim().min(2, "Enter a country.").max(80, "Country name is too long."),
  category: z.enum(enquiryCategories, {
    errorMap: () => ({ message: "Choose an enquiry type." }),
  }),
  subject: z.string().trim().min(3, "Enter a subject.").max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Write at least a sentence so the team knows what you need.")
    .max(4000, "Message is too long."),
  fax: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function isEnquiryCategory(value: string): value is EnquiryCategory {
  return (enquiryCategories as readonly string[]).includes(value);
}

export function fieldErrorMap(error: z.ZodError) {
  const fields: Record<string, string> = {};
  for (const [key, messages] of Object.entries(error.flatten().fieldErrors)) {
    const message = messages?.[0];
    if (message) fields[key] = message;
  }
  return fields;
}
