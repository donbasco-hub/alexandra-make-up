import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

interface HoneypotProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
}

/** Hidden field real users never see or fill; bots that auto-fill every input trip it. */
export function Honeypot<T extends FieldValues>({ register, name }: HoneypotProps<T>) {
  return (
    <div aria-hidden="true" className="absolute top-0 left-[-9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="website">Nu completa acest câmp</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register(name)} />
    </div>
  );
}
