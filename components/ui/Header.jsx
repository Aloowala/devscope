"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Icon from "./Icon";
import Page from "./Page";

const LINKS = [
  ["/", "New brief"],
  ["/briefs", "My briefs"],
  ["/how", "How it works"],
];

export default function Header() {
  const menu = useRef(null);
  return (
    <header className="relative pt-[env(safe-area-inset-top)] print:hidden">
      <Page>
        <nav aria-label="Main" className="flex items-center justify-between border-b-2 border-ink py-4 sm:py-5">
          <Link href="/">
            <Image src="/logo.svg" alt="DevScope" width={214} height={70} className="h-auto w-[156px] sm:w-[214px]" priority unoptimized />
          </Link>
          <div className="hidden gap-8 md:flex">
            {LINKS.map(([href, name]) => (
              <Link key={href} href={href} className="t-label flex h-11 items-center uppercase underline-offset-4 hover:underline">
                {name}
              </Link>
            ))}
          </div>
          <details ref={menu} className="md:hidden">
            <summary aria-label="Menu" className="-mr-3 flex size-11 list-none items-center justify-center">
              <Icon name="menu" className="size-6" />
            </summary>
            <div className="absolute inset-x-6 top-full z-20 -mt-0.5 border-2 border-ink bg-white sm:inset-x-16">
              {LINKS.map(([href, name]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => (menu.current.open = false)}
                  className="t-label flex h-13 items-center border-b border-line px-4 uppercase last:border-0"
                >
                  {name}
                </Link>
              ))}
            </div>
          </details>
        </nav>
      </Page>
    </header>
  );
}
