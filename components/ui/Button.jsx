import Link from "next/link";
import Icon from "./Icon";

const LOOK = {
  primary: "border-2 border-ink bg-ink text-white hover:bg-white hover:text-ink",
  outline: "border-2 border-ink bg-white hover:bg-ink hover:text-white",
  quiet: "underline underline-offset-4 hover:no-underline",
};

// `arrow` marks the step that takes you forward.
export default function Button({ look = "primary", icon, arrow, href, className = "", children, ...props }) {
  const classes = `t-label inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 px-4 py-2 text-center whitespace-nowrap uppercase transition-colors duration-160 disabled:pointer-events-none disabled:opacity-50 ${LOOK[look]} ${className}`;
  const inside = (
    <>
      {icon && <Icon name={icon} className="size-4" />}
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  );
  if (!href) return <button type="button" className={classes} {...props}>{inside}</button>;
  if (href.startsWith("/")) return <Link href={href} className={classes} {...props}>{inside}</Link>;
  return <a href={href} className={classes} {...props}>{inside}</a>;
}

export function IconButton({ icon, label, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`inline-flex size-11 shrink-0 items-center justify-center hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-40 ${className}`}
      {...props}
    >
      <Icon name={icon} className="size-[18px]" />
    </button>
  );
}
