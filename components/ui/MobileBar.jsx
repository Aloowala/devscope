export default function MobileBar({ children }) {
  return (
    <div className="sticky bottom-0 -mx-4 mt-8 flex gap-2 border-t border-line bg-white p-3 sm:hidden print:hidden *:flex-1">
      {children}
    </div>
  );
}
