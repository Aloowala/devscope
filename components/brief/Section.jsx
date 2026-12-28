import { Children } from "react";

export default function Section({ title, empty, children }) {
  return (
    <section>
      <h2 className="mb-2 text-2xl">{title}</h2>
      {Children.count(children) === 0 ? (
        <p className="text-muted">{empty}</p>
      ) : (
        <ul className="divide-y divide-line border border-line bg-white">{children}</ul>
      )}
    </section>
  );
}
