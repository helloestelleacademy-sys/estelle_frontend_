import { cn } from "@/lib/utils";

/** Estelle wordmark: block-built "E" + "stelle" in Libre Baskerville (Figma 174:15 / 174:276). */
export function Logo({ blockColor, textColor, className }: { blockColor: string; textColor: string; className?: string }) {
  return (
    <div className={cn("flex h-[29.456px] items-end gap-[4.154px]", className)} aria-label="Estelle">
      <div className="flex items-end justify-center gap-[1.955px]" aria-hidden>
        <div className="flex w-[8.846px] flex-col gap-[1.769px]">
          <div className="h-[8.66px] w-full" style={{ background: blockColor }} />
          <div className="h-[8.66px] w-full" style={{ background: blockColor }} />
          <div className="h-[8.66px] w-full" style={{ background: blockColor }} />
        </div>
        <div className="flex w-[21.137px] flex-col gap-[2.142px]">
          <div className="h-[8.287px] w-full" style={{ background: blockColor }} />
          <div className="h-[8.101px] w-[14.898px]" style={{ background: blockColor }} />
          <div className="h-[8.101px] w-full" style={{ background: blockColor }} />
        </div>
      </div>
      <span
        className="font-serif text-[29.571px] font-bold leading-[18.623px] tracking-[0.9463px]"
        style={{ color: textColor }}
      >
        stelle
      </span>
    </div>
  );
}
