import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-[13px] font-medium text-charcoal-muted">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "w-full min-h-[48px] px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border border-border bg-warm-white text-charcoal text-base sm:text-[15px]",
          "placeholder:text-charcoal-light/50",
          "focus:outline-none focus:ring-2 focus:ring-lavender/50 focus:border-lavender/30",
          "transition-all duration-200 hover:border-charcoal/15",
          error && "border-rose focus:ring-rose/30",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-rose">{error}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, id, ...props }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-[13px] font-medium text-charcoal-muted">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={cn(
          "w-full min-h-[48px] px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border border-border bg-warm-white text-charcoal text-base sm:text-[15px]",
          "placeholder:text-charcoal-light/50",
          "focus:outline-none focus:ring-2 focus:ring-lavender/50 focus:border-lavender/30",
          "transition-all duration-200 hover:border-charcoal/15 resize-none",
          error && "border-rose focus:ring-rose/30",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-rose">{error}</p>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...props }: SelectProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-[13px] font-medium text-charcoal-muted">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={cn(
          "w-full min-h-[48px] px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border border-border bg-warm-white text-charcoal text-base sm:text-[15px]",
          "focus:outline-none focus:ring-2 focus:ring-lavender/50 focus:border-lavender/30",
          "transition-all duration-200 hover:border-charcoal/15",
          error && "border-rose focus:ring-rose/30",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-rose">{error}</p>}
    </div>
  );
}

interface RadioGroupProps {
  label?: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  error?: string;
  inline?: boolean;
}

export function RadioGroup({
  label,
  name,
  value,
  onChange,
  options,
  required,
  error,
  inline = true,
}: RadioGroupProps) {
  return (
    <div className="space-y-3">
      {label && (
        <p className="block text-[13px] font-medium text-charcoal-muted">
          {label}
          {required && <span className="text-rose ml-0.5">*</span>}
        </p>
      )}
      <div className={cn("flex gap-3", inline ? "flex-wrap" : "flex-col")}>
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              "inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium",
              value === opt.value
                ? "border-lavender-deep bg-lavender-light/50 text-charcoal"
                : "border-border bg-warm-white text-charcoal-muted hover:border-lavender/40"
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
              required={required && !value}
            />
            {opt.label}
          </label>
        ))}
      </div>
      {error && <p className="text-sm text-rose">{error}</p>}
    </div>
  );
}
