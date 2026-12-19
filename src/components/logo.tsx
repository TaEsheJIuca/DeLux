import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="text-lg font-extrabold tracking-[0.2em] text-foreground">
        De<span className="text-primary">Lux</span>
      </span>
    </span>
  );
}
