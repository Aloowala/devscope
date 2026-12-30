import { useId } from "react";

export const inputClass = "min-h-12 w-full border-2 border-ink bg-white px-3 py-2.5 text-base aria-invalid:border-must";

export default function Field({ label, as: As = "input", hint, error, className = "", ...props }) {
  const id = useId();
  const note = error || hint;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="t-label mb-2 block">
        {label}
      </label>
      <As
        id={id}
        className={`${inputClass} ${As === "textarea" ? "field-sizing-content block min-h-24 resize-y" : ""} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      />
      {note && (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={`t-body-s mt-2 ${error ? "text-must" : "text-muted"}`}>
          {note}
        </p>
      )}
    </div>
  );
}
