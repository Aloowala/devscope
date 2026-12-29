import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";

export default function NotFound() {
  return (
    <Page className="py-8 sm:py-12">
      <h1 className="t-display-xl">Not here</h1>
      <p className="mt-2 mb-6 text-muted">This page does not exist. Your briefs are safe in this browser.</p>
      <div className="flex flex-wrap gap-2.5">
        <Button arrow href="/">
          New brief
        </Button>
        <Button look="outline" href="/briefs">
          My briefs
        </Button>
      </div>
    </Page>
  );
}
