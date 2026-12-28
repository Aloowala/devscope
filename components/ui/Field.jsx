import { useId } from "react";

const LIGHT = "border-line bg-white text-ink focus:border-ink aria-invalid:border-red-700";
const DARK = "border-panel-line bg-panel text-on-black focus:border-gold aria-invalid:border-red-400";

export const inputClass = `t-body-m min-h-13 w-full rounded-box border px-4 py-3 ${LIGHT}`;

export default function Field({ label, as: As = "input", dark, hint, error, className = "", ...props }) {
  const id = useId();
  const note = error || hint;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="t-label-m mb-2 block">
        {label}
      </label>
      <As
        id={id}
        className={`t-body-m min-h-13 w-full rounded-box border px-4 py-3 ${dark ? DARK : LIGHT} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      />
      {note && (
        <p
          id={`${id}-note`}
          role={error ? "alert" : undefined}
          className={`t-body-s mt-2 ${error ? (dark ? "text-red-300" : "text-red-700") : dark ? "text-on-black-muted" : "text-muted"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
