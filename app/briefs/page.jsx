import BriefList from "@/components/BriefList";
import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";

export const metadata = { title: "My briefs" };

export default function Briefs() {
  return (
    <Page className="py-6 sm:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="t-display-l">My briefs</h1>
          <p className="mt-1 text-muted">Saved only in this browser. Clear the browser and they are gone.</p>
        </div>
        <Button arrow href="/">
          New brief
        </Button>
      </div>
      <BriefList />
    </Page>
  );
}
