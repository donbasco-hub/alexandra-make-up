"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

import { FormField, fieldClasses } from "@/components/forms/FormField";
import { Honeypot } from "@/components/forms/Honeypot";
import { Button } from "@/components/ui/Button";
import { courseInterestSchema, type CourseInterestInput } from "@/lib/validations/courseInterest";
import { submitCourseInterest } from "@/lib/actions/courseInterest";
import type { CourseView } from "@/types/content";

const LEVELS = [
  { value: "", label: "Alege nivelul actual" },
  { value: "incepatoare", label: "Începătoare" },
  { value: "cu_experienta", label: "Cu experiență de bază" },
  { value: "avansata", label: "Avansată" },
];

export function CourseInterestForm({
  courses,
  defaultCourse,
}: {
  courses: CourseView[];
  defaultCourse?: string;
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CourseInterestInput>({
    resolver: zodResolver(courseInterestSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      course: defaultCourse || courses[0]?.slug || "",
      currentLevel: "",
      preferredPeriod: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(data: CourseInterestInput) {
    setServerError(null);
    const result = await submitCourseInterest(data);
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
        Mulțumim pentru interesul tău! Te vom contacta în curând cu toate detaliile despre curs.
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

      <FormField label="Email" required error={errors.email?.message}>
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

      <FormField label="Curs dorit" required error={errors.course?.message}>
        {({ inputId, describedBy }) => (
          <select
            id={inputId}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("course")}
          >
            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label="Nivel actual" error={errors.currentLevel?.message}>
        {({ inputId, describedBy }) => (
          <select
            id={inputId}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("currentLevel")}
          >
            {LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        label="Perioada dorită"
        hint="Ex: în următoarele 2 luni, weekend-uri, etc."
        error={errors.preferredPeriod?.message}
      >
        {({ inputId, describedBy }) => (
          <input
            id={inputId}
            className={fieldClasses}
            aria-describedby={describedBy}
            {...register("preferredPeriod")}
          />
        )}
      </FormField>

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
