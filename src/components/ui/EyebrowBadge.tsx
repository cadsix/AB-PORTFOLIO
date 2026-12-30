import { cn } from "@/lib/cn";

interface EyebrowBadgeProps {
  label: string;
  className?: string;
}

export function EyebrowBadge({ label, className }: EyebrowBadgeProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center",
        className
      )}
    >
      <span
        className="mb-4 block w-[180px] border-t border-dashed border-border-dashed"
        aria-hidden="true"
      />
      <div className="inline-flex items-center gap-2.5 text-[16px] font-normal leading-[1.2] text-ink-primary">
        <span
          className="h-2 w-2 rounded-full bg-ink-strong"
          aria-hidden="true"
        />
        <span>{label}</span>
      </div>
    </div>
  );
}
