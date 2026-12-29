import { detailOf } from "@/lib/details";

// The shape says the same as the colour, so nobody has to rely on the colour.
const LOOK = {
  ok: ["●", "bg-ok-bg text-ok"],
  must: ["■", "bg-must-bg text-must"],
  check: ["▲", "bg-check-bg text-check"],
};

export default function Tag({ look, className = "", children, ...props }) {
  const [shape, colours] = LOOK[look];
  return (
    <span className={`inline-block px-1.5 text-[13px] leading-6 font-bold ${colours} ${className}`} {...props}>
      <span aria-hidden="true">{shape}</span> {children}
    </span>
  );
}

// Green when it is clear, red when it must be asked, yellow when it is good to know.
export const toneOf = ({ key, state }) => (state === "confirmed" ? "ok" : detailOf(key).must ? "must" : "check");

const NAME = { ok: "Confirmed", must: "Must ask", check: "Good to know" };
export const ItemTag = ({ item }) => <Tag look={toneOf(item)}>{NAME[toneOf(item)]}</Tag>;
