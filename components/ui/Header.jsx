import Link from "next/link";

export default function Header() {
  return (
    <header className="on-dark bg-black text-white print:hidden">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex min-h-14 items-center font-head text-xl font-bold">
          Brief<span className="text-gold">Ready</span>
        </Link>
        <Link href="/briefs" className="flex min-h-14 items-center font-semibold hover:text-gold">
          My briefs
        </Link>
      </nav>
    </header>
  );
}
