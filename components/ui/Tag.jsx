const LOOK = {
  gold: "border-gold bg-gold text-black",
  outline: "border-line text-muted",
  soft: "border-mist bg-mist text-ink",
};

export default function Tag({ look = "outline", children }) {
  return <span className={`t-label-s inline-block shrink-0 whitespace-nowrap rounded border px-2 py-0.5 ${LOOK[look]}`}>{children}</span>;
}

export const PriorityTag = ({ must }) => <Tag look={must ? "gold" : "outline"}>{must ? "Must ask" : "Good to know"}</Tag>;
