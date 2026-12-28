import { Children } from "react";

export default function Section({ id, title, hint, empty, children }) {
  return (
    <section id={id}>
      <h2 className="t-heading-l">{title}</h2>
      {hint && <p className="mt-1 text-muted">{hint}</p>}
      {empty && Children.toArray(children).length === 0 ? <p className="mt-4 text-muted">{empty}</p> : <ul className="mt-2">{children}</ul>}
    </section>
  );
}
