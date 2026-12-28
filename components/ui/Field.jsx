import { useId } from "react";

export const inputClass = "w-full border border-line bg-white px-3 py-2.5 text-base text-ink aria-invalid:border-red-700";

export default function Field({ label, as: As = "input", hint, error, className = "", ...props }) {
  const id = useId();
  const note = error || hint;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label}
      </label>
      <As
        id={id}
        className={`${inputClass} min-h-11 ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      />
      {note && (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={`mt-1 text-sm ${error ? "text-red-700" : "text-muted"}`}>
          {note}
        </p>
      )}
    </div>
  );
}
