"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

import { FormField, fieldClasses } from "@/components/forms/FormField";
import { Honeypot } from "@/components/forms/Honeypot";
import { Button } from "@/components/ui/Button";
import { bookingSchema, type BookingInput } from "@/lib/validations/booking";
import { submitBooking } from "@/lib/actions/booking";
import type { ServiceView } from "@/types/content";

export function BookingForm({
  services,
  defaultService,
}: {
  services: ServiceView[];
  defaultService?: string;
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: defaultService || services[0]?.slug || "",
      preferredDate: "",
      preferredTime: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(data: BookingInput) {
    setServerError(null);
    const result = await submitBooking(data);
    if (result.ok) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setServerError(result.error || "A apărut o eroare. Te rugăm să încerci din nou.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border-champagne/50 bg-champagne/10 text-espresso border p-6 text-sm"
      >
        Mulțumim! Am primit solicitarea ta de programare și te vom contacta în curând pentru a
        confirma detaliile.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Honeypot register={register} name="website" />

      <FormField label="Nume" required error={errors.name?.message}>
        {({ inputId, describedBy }) => (
          <input
            id={inputId}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("name")}
          />
        )}
      </FormField>

      <FormField label="Telefon" required error={errors.phone?.message}>
        {({ inputId, describedBy }) => (
          <input
            id={inputId}
            type="tel"
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("phone")}
          />
        )}
      </FormField>

      <FormField label="Email (opțional)" error={errors.email?.message}>
        {({ inputId, describedBy }) => (
          <input
            id={inputId}
            type="email"
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("email")}
          />
        )}
      </FormField>

      <FormField label="Serviciu dorit" required error={errors.service?.message}>
        {({ inputId, describedBy }) => (
          <select
            id={inputId}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("service")}
          >
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Data dorită" required error={errors.preferredDate?.message}>
          {({ inputId, describedBy }) => (
            <input
              id={inputId}
              type="date"
              className={fieldClasses}
              aria-describedby={describedBy}
              {...register("preferredDate")}
            />
          )}
        </FormField>
        <FormField label="Ora orientativă" error={errors.preferredTime?.message}>
          {({ inputId, describedBy }) => (
            <input
              id={inputId}
              type="time"
              className={fieldClasses}
              aria-describedby={describedBy}
              {...register("preferredTime")}
            />
          )}
        </FormField>
      </div>

      <FormField label="Mesaj (opțional)" error={errors.message?.message}>
        {({ inputId, describedBy }) => (
          <textarea
            id={inputId}
            rows={4}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("message")}
          />
        )}
      </FormField>

      <div>
        <label className="text-espresso-soft flex items-start gap-2.5 text-sm">
          <input type="checkbox" className="mt-0.5" {...register("consent")} />
          <span>
            Sunt de acord cu{" "}
            <Link href="/politica-de-confidentialitate" className="underline underline-offset-2">
              politica de confidențialitate
            </Link>
            .
          </span>
        </label>
        {errors.consent?.message ? (
          <p role="alert" className="mt-1.5 text-xs text-red-800">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {status === "error" && serverError ? (
        <p role="alert" className="text-sm text-red-800">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Se trimite…" : "Trimite solicitarea"}
      </Button>
    </form>
  );
}
