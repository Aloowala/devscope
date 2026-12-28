"use client";
import { useEffect, useId, useRef } from "react";

// Mounted only while open. The browser brings the focus trap and the Escape key.
export default function Dialog({ title, above, onClose, children }) {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={onClose}
      className="pop m-auto max-h-dvh w-full max-w-[560px] overflow-y-auto rounded-l-box rounded-r-[56px] bg-white p-11 text-ink max-sm:mb-0 max-sm:max-w-none max-sm:rounded-r-none max-sm:rounded-tr-[44px] max-sm:px-6 max-sm:pt-8 max-sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
    >
      {above}
      <h2 id={id} className="t-display-m mt-3 mb-3">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
