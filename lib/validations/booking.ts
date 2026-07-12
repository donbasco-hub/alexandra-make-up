import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Te rugăm să introduci numele tău."),
  phone: z
    .string()
    .trim()
    .min(9, "Introdu un număr de telefon valid.")
    .regex(/^[+0-9()\s-]+$/, "Introdu un număr de telefon valid."),
  email: z
    .union([z.literal(""), z.string().trim().email("Adresa de email nu este validă.")])
    .optional(),
  service: z.string().trim().min(1, "Alege un serviciu."),
  preferredDate: z.string().trim().min(1, "Alege o dată dorită."),
  preferredTime: z.string().trim().optional(),
  message: z.string().trim().max(1000, "Mesajul este prea lung.").optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Trebuie să fii de acord cu politica de confidențialitate.",
  }),
  // honeypot — should stay empty; bots tend to fill every field
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
