import BriefList from "@/components/BriefList";
import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";

export const metadata = { title: "My briefs | BriefReady" };

export default function Briefs() {
  return (
    <Page className="py-8 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="t-display-l">My briefs</h1>
          <p className="mt-3 text-muted">Saved only in this browser. Clear the browser and they are gone.</p>
        </div>
        <Button icon="plus" href="/">
          New brief
        </Button>
      </div>
      <BriefList />
    </Page>
  );
}
