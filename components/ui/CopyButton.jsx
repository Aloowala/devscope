"use client";
import { useState } from "react";
import Button from "./Button";

export default function CopyButton({ text, children, ...props }) {
  const [said, setSaid] = useState(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setSaid("Copied");
    } catch {
      setSaid("Copy is blocked");
    }
    setTimeout(() => setSaid(null), 2000);
  };
  return (
    <Button look="outline" icon={said === "Copied" ? "check" : "copy"} onClick={copy} {...props}>
      <span aria-live="polite">{said ?? children}</span>
    </Button>
  );
}
