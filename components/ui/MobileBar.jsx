// The main buttons: in the page on web, fixed to the bottom of the screen on phones.
export default function MobileBar({ className = "", children }) {
  return (
    <div
      className={`flex gap-3 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-10 max-sm:border-t max-sm:border-line max-sm:bg-white max-sm:px-6 max-sm:pt-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] ${className}`}
    >
      {children}
    </div>
  );
}

// Only the icon on phones. The words stay for screen readers.
export const PhoneHidden = ({ children }) => <span className="max-sm:sr-only">{children}</span>;
