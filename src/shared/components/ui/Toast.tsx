import React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cn } from "@/shared/lib/utils";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";

type ToastVariant = "default" | "success" | "error" | "info";

interface ToastData {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastContextValue {
  toasts: ToastData[];
  addToast: (toast: Omit<ToastData, "id">) => void;
  removeToast: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastData[]>([]);

  const addToast = React.useCallback((toast: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      <ToastPrimitives.Provider swipeDirection="right">
        {children}
        <Toaster />
        <ToastPrimitives.Viewport className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-96 max-w-[calc(100vw-2rem)]" />
      </ToastPrimitives.Provider>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

function Toaster() {
  const { toasts, removeToast } = React.useContext(ToastContext)!;

  return (
    <>
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </>
  );
}

const variantStyles: Record<ToastVariant, string> = {
  default: "bg-card border-border",
  success: "bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-700",
  error: "bg-danger-50 dark:bg-danger-900/20 border-danger-200 dark:border-danger-700",
  info: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700",
};

const variantIcons: Record<ToastVariant, React.ReactNode> = {
  default: <Info className="h-4 w-4 text-primary-500" />,
  success: <CheckCircle2 className="h-4 w-4 text-success-600" />,
  error: <AlertCircle className="h-4 w-4 text-danger-500" />,
  info: <Info className="h-4 w-4 text-blue-500" />,
};

function ToastItem({
  title,
  description,
  variant = "default",
  onClose,
}: ToastData & { onClose: () => void }) {
  return (
    <ToastPrimitives.Root
      className={cn(
        "flex w-full items-start gap-3 rounded-xl border p-4 shadow-card",
        "data-[state=open]:animate-slide-in-right",
        "data-[state=closed]:animate-fade-in",
        variantStyles[variant]
      )}
    >
      <div className="mt-0.5">{variantIcons[variant]}</div>
      <div className="flex-1 min-w-0">
        <ToastPrimitives.Title className="text-sm font-semibold text-foreground">
          {title}
        </ToastPrimitives.Title>
        {description && (
          <ToastPrimitives.Description className="text-xs text-muted-foreground mt-0.5">
            {description}
          </ToastPrimitives.Description>
        )}
      </div>
      <ToastPrimitives.Close
        onClick={onClose}
        className="text-muted-foreground hover:text-foreground transition-colors"
      >
        <X className="h-4 w-4" />
      </ToastPrimitives.Close>
    </ToastPrimitives.Root>
  );
}
