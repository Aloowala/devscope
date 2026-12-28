import BriefList from "@/components/BriefList";

export const metadata = { title: "My briefs | BriefReady" };

export default function Briefs() {
  return (
    <>
      <h1 className="mb-6 text-4xl">My briefs</h1>
      <BriefList />
    </>
  );
}
