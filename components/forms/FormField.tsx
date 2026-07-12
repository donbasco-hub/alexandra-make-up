import { useId } from "react";

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (ids: { inputId: string; describedBy?: string }) => React.ReactNode;
}

export function FormField({ label, error, required, hint, children }: FormFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={inputId} className="text-espresso mb-1.5 block text-sm">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-taupe-dark mb-1.5 text-xs">
          {hint}
        </p>
      ) : null}
      {children({ inputId, describedBy })}
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const fieldClasses =
  "w-full border border-nude-soft bg-pearl px-4 py-2.5 text-sm text-espresso placeholder:text-taupe-dark/70 focus:border-espresso";
