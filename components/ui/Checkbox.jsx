import Icon from "./Icon";

// A real checkbox under the drawn one, so the keyboard and screen readers work.
export default function Checkbox({ label, children, ...props }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 pr-1 has-focus-visible:outline-2">
      <input type="checkbox" className="peer sr-only" aria-label={label} {...props} />
      <span className="flex size-6 shrink-0 items-center justify-center rounded border border-muted text-transparent peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white">
        <Icon name="check" className="size-4" />
      </span>
      {children && <span className="min-w-0 text-muted peer-checked:text-ink">{children}</span>}
    </label>
  );
}
