"use client";
import { useEffect, useId, useRef } from "react";
import { IconButton } from "./Button";

// Mounted only while open. The browser brings the focus trap and the Escape key.
export default function Dialog({ title, onClose, children }) {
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
      className="pop m-auto max-h-dvh w-full max-w-[560px] overflow-y-auto border-2 border-ink bg-white text-ink max-sm:mb-0 max-sm:max-w-none max-sm:border-x-0 max-sm:border-b-0"
    >
      <div className="flex items-start justify-between gap-4 border-b-2 border-ink py-3 pr-3 pl-5 sm:pl-6">
        <h2 id={id} className="t-heading min-w-0 pt-1">
          {title}
        </h2>
        <IconButton icon="x" label="Close" onClick={onClose} />
      </div>
      <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">{children}</div>
    </dialog>
  );
}
