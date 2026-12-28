import Link from "next/link";
import Icon from "./Icon";

const LOOK = {
  primary: "rounded-l-box rounded-r-[26px] bg-ink text-white hover:bg-black",
  gold: "rounded-l-box rounded-r-[26px] bg-gold text-black hover:bg-softgold",
  outline: "rounded-box border border-line bg-white hover:border-ink",
  dark: "rounded-box border border-panel-line bg-panel text-on-black hover:border-on-black-muted",
  quiet: "hover:underline underline-offset-4",
};

export default function Button({ look = "primary", small, icon, href, className = "", children, ...props }) {
  const size = small ? "min-h-11 px-4 sm:min-h-10" : "min-h-13 px-6 max-sm:px-4";
  const classes = `t-label-m inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-2.5 py-2 text-center transition-transform duration-160 ease-out-strong active:scale-[0.97] disabled:opacity-50 ${size} ${LOOK[look]} ${className}`;
  const inside = (
    <>
      {icon && <Icon name={icon} />}
      {children}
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
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-box text-muted hover:bg-mist hover:text-ink ${className}`}
      {...props}
    >
      <Icon name={icon} />
    </button>
  );
}
