"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Icon from "./Icon";

const LINKS = [
  ["/", "New brief"],
  ["/briefs", "My briefs"],
  ["/#how", "How it works"],
];

export default function Header() {
  const menu = useRef(null);
  return (
    <header className="border-b border-line print:hidden">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-6 sm:h-20 sm:px-16">
        <Link href="/" className="flex h-11 items-center">
          <Image src="/logo.svg" alt="BriefReady" width={146} height={26} className="h-auto w-[124px] sm:w-[146px]" priority unoptimized />
        </Link>
        <div className="hidden gap-8 sm:flex">
          {LINKS.map(([href, name]) => (
            <Link key={href} href={href} className="t-label-m flex h-11 items-center underline-offset-4 hover:underline">
              {name}
            </Link>
          ))}
        </div>
        <details ref={menu} className="sm:hidden">
          <summary aria-label="Menu" className="-mr-3 flex size-11 list-none items-center justify-center">
            <Icon name="menu" className="size-6" />
          </summary>
          <div className="absolute inset-x-0 z-20 border-y border-line bg-white px-6 py-2 shadow-lift">
            {LINKS.map(([href, name]) => (
              <Link key={href} href={href} onClick={() => (menu.current.open = false)} className="t-label-m flex h-12 items-center">
                {name}
              </Link>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
