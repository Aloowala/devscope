"use client";
import { useParams } from "next/navigation";
import { useBrief, useSavingBlocked } from "@/lib/store";
import Button from "./ui/Button";

// Loads the brief in the address, or says why it is not here.
export default function BriefGate({ children }) {
  const { id } = useParams();
  const brief = useBrief(id);
  const blocked = useSavingBlocked();
  if (brief === undefined) return <p className="text-muted">Opening the brief…</p>;
  if (brief === null) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl">This brief is saved in another browser.</h1>
        <p>Briefs stay on the device where they were made. If you deleted it, it is gone.</p>
        <Button href="/">Make a new brief</Button>
      </div>
    );
  }
  return (
    <>
      {blocked && (
        <p role="alert" className="mb-6 bg-softgold p-3 text-deepgold print:hidden">
          This brief will be lost when you close the page.
        </p>
      )}
      {children(brief)}
    </>
  );
}
