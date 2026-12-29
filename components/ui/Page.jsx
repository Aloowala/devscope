// The page width and side space from the design.
export default function Page({ className = "", ...props }) {
  return <div className={`mx-auto w-full max-w-[1488px] px-6 sm:px-16 ${className}`} {...props} />;
}
