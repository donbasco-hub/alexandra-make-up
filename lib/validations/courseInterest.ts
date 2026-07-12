import { z } from "zod";

export const courseInterestSchema = z.object({
  name: z.string().trim().min(2, "Te rugăm să introduci numele tău."),
  phone: z
    .string()
    .trim()
    .min(9, "Introdu un număr de telefon valid.")
    .regex(/^[+0-9()\s-]+$/, "Introdu un număr de telefon valid."),
  email: z.string().trim().email("Adresa de email nu este validă."),
  course: z.string().trim().min(1, "Alege un curs."),
  currentLevel: z.string().trim().optional(),
  preferredPeriod: z.string().trim().optional(),
  message: z.string().trim().max(1000, "Mesajul este prea lung.").optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Trebuie să fii de acord cu politica de confidențialitate.",
  }),
  website: z.string().max(0).optional(),
});

export type CourseInterestInput = z.infer<typeof courseInterestSchema>;
