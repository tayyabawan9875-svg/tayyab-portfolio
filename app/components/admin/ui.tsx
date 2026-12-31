"use client";

import { AlertDialog } from "radix-ui";
import { CheckCircle2, CircleAlert, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { buttonClass, inputClass } from "./button-class";

export { buttonClass, inputClass };

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#0f1f2c]">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[0.8125rem] text-[#5d6b77]">{hint}</span>}
    </label>
  );
}

// ---- notifications ---------------------------------------------------------

type Toast = { id: number; good: boolean; message: string; link?: { href: string; label: string } };
type Notify = (message: string, options?: { error?: boolean; link?: Toast["link"] }) => void;
const ToastContext = createContext<Notify>(() => {});
export const useNotify = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const notify = useCallback<Notify>((message, options) => {
    setToast({ id: Date.now(), good: !options?.error, message, link: options?.link });
  }, []);

  useEffect(() => {
    // Errors and links stay until dismissed.
    if (!toast?.good || toast.link) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={notify}>
      {children}
      <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-4 z-70 sm:left-auto sm:w-96">
        {toast && (
          <div key={toast.id} className="flex items-start gap-3 rounded-md bg-[#021B2C] p-4 text-sm text-white shadow-lg">
            {toast.good ? (
              <CheckCircle2 className="size-5 shrink-0 text-[#7fd1a4]" aria-hidden="true" />
            ) : (
              <CircleAlert className="size-5 shrink-0 text-[#ffb1a8]" aria-hidden="true" />
            )}
            <p className="flex-1 leading-relaxed">
              {toast.message}{" "}
              {toast.link && (
                <a
                  href={toast.link.href}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold whitespace-nowrap underline underline-offset-4"
                >
                  {toast.link.label}
                </a>
              )}
            </p>
            <button type="button" aria-label="Dismiss" onClick={() => setToast(null)}>
              <X className="size-4.5" />
            </button>
          </div>
        )}
      </div>
    </ToastContext>
  );
}

// ---- confirmation ----------------------------------------------------------

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  action,
  danger = false,
  typeToConfirm,
  children,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  action: string;
  danger?: boolean;
  /** A word the person must type first, for actions that cannot be undone. */
  typeToConfirm?: string;
  children?: ReactNode;
  onConfirm: () => Promise<boolean>;
}) {
  const [typed, setTyped] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(next) => {
        if (pending) return;
        setTyped("");
        onOpenChange(next);
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-60 bg-[#021B2C]/55" />
        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-60 max-h-[90dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg bg-white p-6 font-interface text-[#0f1f2c] shadow-xl">
          <AlertDialog.Title className="text-lg font-bold">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 leading-relaxed text-[#46535f]">
            {description}
          </AlertDialog.Description>
          {children && <div className="mt-4">{children}</div>}
          {typeToConfirm && (
            <div className="mt-4">
              <Field label={`Type ${typeToConfirm} to confirm`}>
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  autoComplete="off"
                  className={inputClass}
                />
              </Field>
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <AlertDialog.Cancel className={buttonClass("outline")} disabled={pending}>
              Cancel
            </AlertDialog.Cancel>
            <button
              type="button"
              disabled={pending || (!!typeToConfirm && typed !== typeToConfirm)}
              className={buttonClass(danger ? "danger" : "primary")}
              onClick={() =>
                startTransition(async () => {
                  if (await onConfirm()) {
                    setTyped("");
                    onOpenChange(false);
                  }
                })
              }
            >
              {pending ? "Please wait…" : action}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
