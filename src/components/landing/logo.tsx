import Image from "next/image";
import { cn } from "@/lib/utils";

/** Wordmark used by the previous Estelle frontend. */
export function Logo({ textColor, className }: { blockColor: string; textColor: string; className?: string }) {
  const light = textColor.toLowerCase() === "#faf8fc" || textColor.toLowerCase() === "#ffffff";
  return (
    <span className={cn("relative block h-10 w-[140px] shrink-0 overflow-hidden", className)}>
      <Image src="/assets/estelle-wordmark.png" alt="Estelle" width={140} height={140} className={cn("absolute top-1/2 left-0 h-[140px] w-[140px] max-w-none -translate-y-1/2", light && "brightness-0 invert")} />
    </span>
  );
}
