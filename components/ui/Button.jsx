import Link from "next/link";

const LOOK = {
  primary: "rounded-r-full bg-black px-6 text-white hover:bg-panel",
  gold: "rounded-r-full bg-gold px-6 text-black hover:bg-softgold",
  outline: "rounded-r-full border border-ink bg-white px-6 hover:bg-softgold",
  quiet: "px-2 text-deepgold underline underline-offset-4 hover:text-black",
};

export default function Button({ look = "primary", href, className = "", ...props }) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 py-2 text-center font-semibold disabled:opacity-50 ${LOOK[look]} ${className}`;
  if (!href) return <button type="button" className={classes} {...props} />;
  if (href.startsWith("/")) return <Link href={href} className={classes} {...props} />;
  return <a href={href} className={classes} {...props} />;
}
