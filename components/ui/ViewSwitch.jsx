import Link from "next/link";

// Phones only: moves between the brief and the message to the client.
export default function ViewSwitch({ id, on }) {
  return (
    <nav aria-label="View" className="mb-6 grid grid-cols-2 border-2 border-ink bg-white p-1 sm:hidden">
      {[
        [`/brief/${id}`, "Scope review"],
        [`/brief/${id}/send`, "Client"],
      ].map(([href, name]) => (
        <Link
          key={name}
          href={href}
          aria-current={name === on ? "page" : undefined}
          className="t-label flex min-h-11 items-center justify-center aria-[current]:bg-ink aria-[current]:text-white"
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
