import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  error?: string;
}

const fieldBase =
  "peer w-full rounded border bg-surface-2/80 px-4 pt-6 pb-2 text-white placeholder-transparent outline-none transition-colors focus:border-white focus:bg-elevated/80";

const labelBase =
  "pointer-events-none absolute left-4 top-4 origin-left text-muted transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldProps;

/** Netflix-style floating-label input. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className="w-full">
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          placeholder={label}
          aria-invalid={Boolean(error)}
          className={cn(fieldBase, error ? "border-brand" : "border-white/20", className)}
          {...props}
        />
        <label htmlFor={inputId} className={labelBase}>
          {label}
        </label>
      </div>
      {error && <p className="mt-1.5 text-sm text-brand">{error}</p>}
    </div>
  );
});

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className="w-full">
      <div className="relative">
        <textarea
          ref={ref}
          id={inputId}
          placeholder={label}
          aria-invalid={Boolean(error)}
          className={cn(
            fieldBase,
            "min-h-28 resize-y",
            error ? "border-brand" : "border-white/20",
            className,
          )}
          {...props}
        />
        <label htmlFor={inputId} className={labelBase}>
          {label}
        </label>
      </div>
      {error && <p className="mt-1.5 text-sm text-brand">{error}</p>}
    </div>
  );
});
