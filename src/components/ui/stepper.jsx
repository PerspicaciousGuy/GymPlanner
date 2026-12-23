import { cn } from '@/lib/utils';

export function Stepper({ value, onChange, placeholder = "0", className }) {
  return (
    <div className={cn("flex min-h-11 items-stretch overflow-hidden rounded-[var(--app-radius-md)] bg-[var(--app-surface-muted)] focus-within:ring-2 focus-within:ring-ring", className)}>
      <input
        type="text"
        inputMode="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-center text-base font-semibold tabular-nums text-foreground outline-none px-2 placeholder:text-muted-foreground"
      />
    </div>
  );
}
