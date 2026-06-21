import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().optional(), // Anti-spam field
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const leadStatusSchema = z.enum(["new", "contacted", "spam"]);
export type LeadStatus = z.infer<typeof leadStatusSchema>;
