"use client";

import { useId } from "react";
import { cn } from "@/utils/cn";

const inputClasses =
  "block w-full bg-transparent border-0 border-b border-border px-0 py-3 text-base text-ink placeholder:text-ink-faint/70 " +
  "focus:border-evergreen focus:outline-none transition-colors duration-300 " +
  "appearance-none";

export function Label({ htmlFor, required, children, className }) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block text-[10px] font-medium uppercase tracking-[0.22em] text-ink-faint",
        className,
      )}
    >
      {children}
      {required && <span className="ml-1 text-rust">*</span>}
    </label>
  );
}

export function Input({ label, required, className, id, type = "text", ...props }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      <input
        id={fieldId}
        type={type}
        required={required}
        className={inputClasses}
        {...props}
      />
    </div>
  );
}

export function Textarea({ label, required, className, rows = 4, id, ...props }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        className={cn(inputClasses, "resize-y")}
        {...props}
      />
    </div>
  );
}

export function Select({ label, required, className, id, children, ...props }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          id={fieldId}
          required={required}
          className={cn(inputClasses, "pr-8 cursor-pointer")}
          {...props}
        >
          {children}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-faint"
        >
          ▾
        </span>
      </div>
    </div>
  );
}

export function Checkbox({ label, name, id, className, ...props }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <label
      htmlFor={fieldId}
      className={cn(
        "group flex cursor-pointer items-start gap-3 text-sm text-ink-soft",
        className,
      )}
    >
      <span className="relative mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center border border-border-strong bg-transparent transition-colors group-hover:border-evergreen">
        <input
          id={fieldId}
          name={name}
          type="checkbox"
          className="peer absolute inset-0 cursor-pointer appearance-none opacity-0"
          {...props}
        />
        <span className="pointer-events-none absolute inset-[3px] scale-0 bg-evergreen transition-transform duration-200 peer-checked:scale-100" />
      </span>
      <span className="leading-snug">{label}</span>
    </label>
  );
}
