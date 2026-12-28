export default function Tag({ gold, children }) {
  return (
    <span className={`inline-block px-2 py-0.5 text-sm font-medium ${gold ? "bg-softgold text-deepgold" : "bg-paper text-muted"}`}>
      {children}
    </span>
  );
}
