import Icon from "./Icon";

// A real checkbox under the drawn one, so the keyboard and screen readers work.
export default function Checkbox({ label, children, ...props }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 pr-1 has-focus-visible:outline-3">
      <input type="checkbox" className="peer sr-only" aria-label={label} {...props} />
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-ink bg-white text-transparent peer-checked:bg-ink peer-checked:text-white">
        <Icon name="check" className="size-3.5" />
      </span>
      {children && <span className="t-body-s min-w-0 pt-0.5 text-muted peer-checked:text-ink">{children}</span>}
    </label>
  );
}
