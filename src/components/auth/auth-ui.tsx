"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { cn } from "@/lib/utils";

/** Figma 168:540 / 168:622 / 168:732 — form column left, framed portrait panel bleeding off the right. */
export function AuthShell({
  children,
  panel,
}: {
  children: ReactNode;
  /** Figma panel geometry per frame (left offset from centre, width, height, border). */
  panel: { left: number; width: number; height: number; border: number };
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf8fd]">
      <div
        className="pointer-events-none absolute top-0 hidden rounded-[24px] border-solid border-brand lg:block"
        style={{ left: `calc(50% + ${panel.left}px)`, width: panel.width, height: panel.height, borderWidth: panel.border }}
        data-auth-panel
      >
        <div className="absolute inset-0 overflow-hidden rounded-[22px]">
          <img src="/figma/auth/portrait.jpg" alt="" className="size-full object-cover object-top" />
          <div className="absolute inset-0 bg-[rgba(120,82,169,0.49)] mix-blend-soft-light" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-8 pb-16 sm:px-8 lg:px-[120px] lg:pt-0 lg:pb-[120px]">
        <Link href="/" className="inline-block lg:hidden" aria-label="Estelle home">
          <Logo blockColor="#341e4c" textColor="#341e4c" />
        </Link>
        <div className="mt-10 w-full max-w-[568px] lg:mt-[161px]" data-auth-form>
          {children}
        </div>
      </div>
    </div>
  );
}

export function SwitchLink({ prompt, href, label, className }: { prompt: string; href: string; label: string; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-[5px] leading-[1.2]", className)}>
      <span className="text-lg whitespace-pre-wrap text-plum sm:text-[24px]">{prompt}</span>
      <Link href={href} className="text-base text-[#7852a9] underline underline-offset-4 sm:text-[22px]">
        {label}
      </Link>
    </p>
  );
}

export function Field({
  label,
  labelClass = "text-plum",
  gap = 31,
  children,
  htmlFor,
}: {
  label: string;
  labelClass?: string;
  gap?: number;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="flex w-full flex-col" style={{ gap: gap - 24 }}>
      <label htmlFor={htmlFor} className={cn("text-lg leading-[1.2] font-semibold sm:text-[20px]", labelClass)}>
        {label}
      </label>
      {children}
    </div>
  );
}

/** 64px input box with a leading icon, as in the frames. Border is #bfbfbf on sign in, plum on create account. */
export function IconInput({
  icon,
  iconSize = 32,
  borderClass = "border-[#bfbfbf]",
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { icon: string; iconSize?: number; borderClass?: string }) {
  return (
    <div
      className={cn(
        "flex h-[64px] w-full items-center gap-[8px] rounded-[12px] border-[1.047px] px-[12px] transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
        borderClass,
        className,
      )}
    >
      <img src={icon} alt="" className="shrink-0" style={{ width: iconSize, height: iconSize }} />
      <input
        {...props}
        className="h-full w-full bg-transparent text-[16.746px] text-plum outline-none placeholder:text-[#bdbdbd]"
      />
    </div>
  );
}

export function PasswordInput({
  borderClass = "border-[#bfbfbf]",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { borderClass?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div
      className={cn(
        "flex h-[64px] w-full items-center gap-[8px] rounded-[12px] border-[1.047px] pr-[16px] pl-[12px] transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
        borderClass,
      )}
    >
      <Lock className="size-[22px] shrink-0 text-[#bdbdbd]" strokeWidth={2.4} aria-hidden />
      <input
        {...props}
        type={show ? "text" : "password"}
        className="h-full w-full bg-transparent text-[16.746px] tracking-[0.12em] text-plum outline-none placeholder:tracking-normal placeholder:text-[#bdbdbd]"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        className="shrink-0 opacity-90 transition-opacity hover:opacity-60"
      >
        <img src="/figma/auth/eye-off.svg" alt="" className="h-[24px] w-[30px]" />
      </button>
    </div>
  );
}

export function TermsCheckbox({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-[16px] text-base leading-[1.2] text-plum sm:items-center sm:text-[20px]">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} required />
      <span
        aria-hidden
        className="mt-[1px] size-[24px] shrink-0 rounded-[4px] border border-plum transition-colors peer-checked:bg-plum peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 sm:mt-0"
      />
      <span>
        I agree to platform{" "}
        <a href="#" className="font-medium text-brand underline underline-offset-4">
          Terms of service
        </a>{" "}
        and{" "}
        <a href="#" className="text-brand underline underline-offset-4">
          Privacy Policy
        </a>
      </span>
    </label>
  );
}

export function ContinueButton({ disabled }: { disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="btn-effect flex h-[64px] w-full items-center justify-center rounded-[10.251px] bg-gold text-xl leading-[1.2] font-semibold text-plum drop-shadow-[0px_2px_1px_#f4d03e] transition-[transform,opacity] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:h-[80px] sm:text-[24px]"
    >
      Continue
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="flex w-full items-center gap-[15px]" role="separator">
      <img src="/figma/auth/or-line.svg" alt="" className="h-px min-w-0 flex-1" />
      <span className="w-[28px] font-poppins text-[20px] leading-[1.2] text-plum">Or</span>
      <img src="/figma/auth/or-line.svg" alt="" className="h-px min-w-0 flex-1" />
    </div>
  );
}

export function SocialButtons() {
  return (
    <div className="flex items-center gap-[40px]">
      <button
        type="button"
        aria-label="Continue with Google"
        className="relative size-[64px] rounded-full border border-[#caa0ff] transition-colors hover:bg-[#caa0ff]/15 sm:size-[76px]"
      >
        <img src="/figma/auth/google.svg" alt="" className="absolute inset-[22.37%_23.68%_25%_23.68%]" />
      </button>
      <button
        type="button"
        aria-label="Continue with LinkedIn"
        className="relative size-[64px] rounded-full border border-[#caa0ff] transition-colors hover:bg-[#caa0ff]/15 sm:size-[76px]"
      >
        <img src="/figma/auth/linkedin.svg" alt="" className="absolute top-[22.4%] left-[23.7%] size-[52.6%]" />
      </button>
    </div>
  );
}

/**
 * Figma 168:809 "Player Card" — shown on the active sign-in state.
 * The name/avatar/level here are the design's sample content; wire to the account lookup before launch.
 */
export function PlayerCard({ name, level, avatar }: { name: string; level: string; avatar: string }) {
  return (
    <div className="relative h-[113px] w-full max-w-[438px] overflow-hidden rounded-[4.285px] bg-white" data-player-card>
      <div className="absolute inset-x-0 top-0 h-[47.852px] bg-brand/20" />
      <p className="absolute top-[15px] left-[16.07px] text-[14.284px] font-semibold text-plum">Player Card</p>
      <div className="absolute top-[62.85px] left-[16.07px] flex items-center gap-[6.785px]">
        <img src={avatar} alt="" className="size-[44.174px] rounded-full" />
        <p className="text-[12.897px] font-medium text-plum">{name}</p>
      </div>
      <p className="absolute top-[79.63px] right-[16px] text-[14.284px] font-medium whitespace-nowrap text-[#8c8c8c]">{level}</p>
      <img src="/figma/auth/shield-ring.svg" alt="" className="absolute top-[8.39px] right-[48.6px] size-[69.635px]" />
      <img
        src="/figma/auth/shield.png"
        alt=""
        className="pointer-events-none absolute top-[6.43px] right-[46.6px] h-[75.487px] w-[73.073px] object-bottom"
      />
    </div>
  );
}
