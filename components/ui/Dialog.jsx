"use client";
import { useEffect, useId, useRef } from "react";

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
    <dialog ref={ref} aria-labelledby={id} onCancel={onClose} className="m-auto w-[min(32rem,calc(100vw-2rem))] bg-white p-6">
      <h2 id={id} className="mb-4 text-2xl">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
