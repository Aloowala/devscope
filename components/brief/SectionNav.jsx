"use client";
import { useEffect, useState } from "react";

export default function SectionNav({ sections }) {
  const [current, setCurrent] = useState(sections[0][0]);
  const ids = sections.map(([id]) => id).join(" ");
  useEffect(() => {
    // The section that crosses a line in the upper part of the screen is the current one.
    const watcher = new IntersectionObserver((seen) => seen.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), {
      rootMargin: "-20% 0px -79% 0px",
    });
    ids.split(" ").forEach((id) => watcher.observe(document.getElementById(id)));
    return () => watcher.disconnect();
  }, [ids]);
  return (
    <nav aria-label="Sections" className="hidden xl:sticky xl:top-6 xl:block">
      {sections.map(([id, name, count]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={current === id ? "true" : undefined}
          className={`t-body-s flex min-h-11 items-center justify-between rounded-l-box rounded-r-[22px] px-3.5 hover:bg-paper ${current === id ? "bg-mist font-semibold" : ""}`}
        >
          {name}
          <span className="font-normal text-muted">{count}</span>
        </a>
      ))}
    </nav>
  );
}
