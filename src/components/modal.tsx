"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CloseIcon } from "./icons";

/**
 * Centred dialog. Closes on the button, Escape, or a click outside.
 * The dialog fills the visible screen (dvh follows the mobile browser
 * toolbar) and centres the panel. onClose runs after the exit animation.
 */
export function Modal({ labelledBy, className, onClose, children }: { labelledBy: string; className: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const close = () => setClosing(true);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      data-closing={closing || undefined}
      onCancel={(e) => { e.preventDefault(); close(); }}
      // The browser can force a close, e.g. on a second Escape.
      onClose={() => { if (!ref.current?.open) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onAnimationEnd={(e) => { if (closing && e.target === e.currentTarget) onClose(); }}
      className="modal fixed inset-x-0 top-0 m-0 h-dvh max-h-none w-full max-w-none place-items-center bg-white/90 p-4 text-ink open:grid backdrop:bg-transparent"
    >
      <div className={`modal-panel relative max-h-full w-full overflow-y-auto rounded-xl border border-black/10 bg-white shadow-xl ${className}`}>
        {children}
        <button
          type="button"
          onClick={close}
          aria-label="បិទ / Close"
          className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-primary text-white shadow-md"
        >
          <CloseIcon />
        </button>
      </div>
    </dialog>
  );
}
