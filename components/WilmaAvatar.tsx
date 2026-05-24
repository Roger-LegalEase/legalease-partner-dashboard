import { cn } from "@/lib/utils";

export function WilmaAvatar({ className, label = "W" }: { className?: string; label?: string }) {
  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-base font-black italic text-teal",
        className
      )}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
