import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-5 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none", className)} />;
}

export function ScreenLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-[#faf8fd]" role="status" aria-live="polite" aria-label={label}>
      <div className="grid size-20 place-items-center rounded-[24px] border border-brand/10 bg-white shadow-[0_12px_35px_rgba(52,30,76,0.08)]">
        <Spinner className="size-9 border-[3px] text-brand" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
