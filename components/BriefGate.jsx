"use client";
import { useParams } from "next/navigation";
import { useBrief, useSavingBlocked } from "@/lib/store";
import Button from "./ui/Button";
import Page from "./ui/Page";

// Loads the brief in the address, or says why it is not here.
export default function BriefGate({ children }) {
  const { id } = useParams();
  const brief = useBrief(id);
  const blocked = useSavingBlocked();
  if (brief === undefined) return <Page className="py-12 text-muted">Opening the brief…</Page>;
  if (brief === null) {
    return (
      <Page className="py-8 sm:py-12">
        <h1 className="t-display-l">This brief is saved in another browser.</h1>
        <p className="mt-3 mb-6 text-muted">Briefs stay on the device where they were made. If you deleted it, it is gone.</p>
        <Button arrow href="/">
          New brief
        </Button>
      </Page>
    );
  }
  return (
    <Page className="py-6 sm:py-10 print:p-0">
      {blocked && (
        <p role="alert" className="mb-6 bg-check-bg px-4 py-3 font-bold text-check print:hidden">
          This brief will be lost when you close the page.
        </p>
      )}
      {children(brief)}
    </Page>
  );
}
