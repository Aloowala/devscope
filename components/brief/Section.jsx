import { Children } from "react";

export default function Section({ id, title, hint, empty, children }) {
  return (
    <section id={id} tabIndex={id && -1} className="card scroll-mt-20 outline-none lg:scroll-mt-6">
      <h2 className="t-heading">{title}</h2>
      {hint && <p className="t-body-s mt-1 text-muted">{hint}</p>}
      {empty && Children.toArray(children).length === 0 ? (
        <p className="mt-3 border-t border-line pt-4 text-muted">{empty}</p>
      ) : (
        <ul className="mt-3 *:border-t *:border-line">{children}</ul>
      )}
    </section>
  );
}
