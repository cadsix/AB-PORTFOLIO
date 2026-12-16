import { cn } from "@/lib/cn";

interface EyebrowBadgeProps {
  label: string;
  className?: string;
}

export function EyebrowBadge({ label, className }: EyebrowBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface-elevated px-4 py-1.5 text-[15px] font-normal leading-[1.2] text-ink-primary",
        className
      )}
    >
      <span
        className="h-2 w-2 rounded-full bg-ink-strong"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
