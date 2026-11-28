"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ScreenLoader, Spinner } from "@/components/ui/loading";
import { api, session, setAccount, ApiError } from "@/lib/api";
import { useRouter } from "next/navigation";
import {
  Backpack,
  Briefcase,
  Camera,
  Check,
  ChevronLeft,
  Clock,
  Crown,
  Flame,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Zap,
  Award,
  ArrowRight,
} from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { PlatformIcon } from "./icons";
import {
  classes,
  levels,
  platforms,
  pledges,
  type ClassId,
  type LevelId,
  type PlatformId,
  type PledgeId,
} from "@/lib/journey";
import { cn } from "@/lib/utils";

const classIcon = { student: Backpack, creator: Camera, founder: Briefcase };
const levelIcon = { novice: Shield, apprentice: Swords, master: Crown };
const pledgeIcon = { casual: Flame, regular: Zap, hardcore: Trophy };

const STEPS = 4;

export function Onboarding() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState<string>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [classId, setClassId] = useState<ClassId>();
  const [levelId, setLevelId] = useState<LevelId>();
  const [platformId, setPlatformId] = useState<PlatformId>();
  const [pledgeId, setPledgeId] = useState<PledgeId>();
  useEffect(() => { (async () => {
    try {
      const user = await session(); setAccount(user); setName(`${user.firstName} ${user.lastName}`);
      const { onboarding } = await api<{onboarding: {classId?: ClassId; levelId?: LevelId; platformId?: PlatformId; pledgeId?: PledgeId; completedAt?: string} | null}>("/auth/onboarding", {}, true);
      if (onboarding) {
        setClassId(onboarding.classId); setLevelId(onboarding.levelId); setPlatformId(onboarding.platformId); setPledgeId(onboarding.pledgeId);
        const missing = [onboarding.classId, onboarding.levelId, onboarding.platformId, onboarding.pledgeId].findIndex(value => !value);
        setStep(onboarding.completedAt ? 0 : missing < 0 ? 3 : missing);
      }
      setReady(true);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) router.replace("/sign-in");
      else setError("Unable to load your onboarding. Please refresh and try again.");
    }
  })(); }, [router]);

  const chosen = [classId, levelId, platformId, pledgeId][step];
  const cls = classes.find((c) => c.id === classId);

  async function next() {
    if (busy || !chosen) return;
    setBusy(true); setError("");
    const keys = ["classId", "levelId", "platformId", "pledgeId"];
    try { await api("/auth/onboarding", {method: "PATCH", body: JSON.stringify({[keys[step]]: chosen, ...(step === STEPS - 1 ? {complete: true} : {})})}, true); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to save your choices."); setBusy(false); return; }
    setBusy(false);
    if (step < STEPS - 1) return setStep(step + 1);
    setStep(STEPS);
  }

  if (!ready) return error ? <div className="min-h-dvh bg-[#faf8fd] p-8" role="alert">{error}</div> : <ScreenLoader label="Loading onboarding" />;

  if (step === STEPS) {
    return (
      <Welcome
        name={name}
        classTitle={cls!.title}
        xp={cls!.xp}
        platform={platforms.find((p) => p.id === platformId)!}
        pledge={pledges.find((p) => p.id === pledgeId)!}
        onEnter={() => router.push("/path")}
      />
    );
  }

  const cta = ["Continue", "Continue", "Continue", "I commit to this"][step];

  return (
    <div className="flex min-h-dvh flex-col bg-[#faf8fd]">
      {error && <p role="alert" className="p-4 text-center text-red-700">{error}</p>}
      {/* top bar: back · progress · step */}
      <header className="mx-auto flex w-full max-w-[720px] items-center gap-4 px-4 pt-5 sm:px-6 sm:pt-8">
        <button
          type="button"
          onClick={() => (step === 0 ? router.push("/create-account") : setStep(step - 1))}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-plum/10 bg-white text-plum shadow-sm transition hover:bg-plum/5"
          aria-label="Back"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {Array.from({ length: STEPS }).map((_, i) => (
            <span key={i} className="h-2 flex-1 overflow-hidden rounded-full bg-plum/10">
              <span
                className="block h-full rounded-full bg-brand transition-[width] duration-500"
                style={{ width: i < step ? "100%" : i === step ? (chosen ? "100%" : "35%") : "0%" }}
              />
            </span>
          ))}
        </div>
        <span className="shrink-0 text-sm font-semibold text-plum/60">
          {step + 1}/{STEPS}
        </span>
      </header>

      <main key={step} className="step-in mx-auto w-full max-w-[720px] flex-1 px-4 pt-8 pb-36 sm:px-6 sm:pt-12">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-[13px] font-semibold text-plum">
          <Sparkles className="size-3.5" /> Step {step + 1} of {STEPS}
        </p>

        {step === 0 && (
          <Question title="Choose your class" body="Select the path that best describes your current goals on Estelle. You can always change this later.">
            <div className="grid gap-3">
              {classes.map((c) => {
                const Icon = classIcon[c.id];
                return (
                  <OptionCard key={c.id} selected={classId === c.id} onSelect={() => setClassId(c.id)} badge={c.recommended ? "Recommended" : undefined}>
                    <IconTile selected={classId === c.id}>
                      <Icon className="size-6" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-semibold text-plum">
                        {c.title} <span className="text-sm font-medium text-plum/45">· {c.role}</span>
                      </p>
                      <p className="mt-1 text-[15px] leading-snug text-plum/70">{c.body}</p>
                      <XpChip active={classId === c.id}>+{c.xp} XP</XpChip>
                    </div>
                  </OptionCard>
                );
              })}
            </div>
          </Question>
        )}

        {step === 1 && (
          <Question title="Where are you starting from?" body="Pick your experience level. It sets your first challenges and your XP multiplier.">
            <div className="grid gap-3">
              {levels.map((l) => {
                const Icon = levelIcon[l.id];
                return (
                  <OptionCard key={l.id} selected={levelId === l.id} onSelect={() => setLevelId(l.id)}>
                    <IconTile selected={levelId === l.id}>
                      <Icon className="size-6" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-semibold text-plum">{l.title}</p>
                      <p className="mt-1 text-[15px] leading-snug text-plum/70">{l.body}</p>
                      <div className="mt-3 flex items-center gap-3">
                        <XpChip active={levelId === l.id} className="mt-0">
                          {l.multiplier.toFixed(1)}× XP
                        </XpChip>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-plum/10">
                          <span
                            className={cn("block h-full rounded-full", levelId === l.id ? "bg-gold" : "bg-plum/25")}
                            style={{ width: `${(l.multiplier / 2) * 100}%` }}
                          />
                        </span>
                      </div>
                    </div>
                  </OptionCard>
                );
              })}
            </div>
          </Question>
        )}

        {step === 2 && (
          <Question title="Choose your platform" body="Where do you want to grow first? Your action tasks will be posted here.">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {platforms.map((p) => (
                <OptionCard key={p.id} selected={platformId === p.id} onSelect={() => setPlatformId(p.id)} className="flex-col items-center justify-center gap-3 py-8 text-center">
                  <PlatformIcon id={p.id} className={cn("size-9", platformId === p.id ? "text-plum" : "text-plum/80")} />
                  <span className="text-[15px] font-semibold text-plum">{p.title}</span>
                </OptionCard>
              ))}
            </div>
          </Question>
        )}

        {step === 3 && (
          <Question title="The pledge" body="How much time can you give Estelle each day? Your XP boost grows with your commitment.">
            <div className="grid gap-3">
              {pledges.map((p) => {
                const Icon = pledgeIcon[p.id];
                return (
                  <OptionCard key={p.id} selected={pledgeId === p.id} onSelect={() => setPledgeId(p.id)}>
                    <IconTile selected={pledgeId === p.id}>
                      <Icon className="size-6" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3 pr-9">
                        <p className="text-lg font-semibold text-plum">{p.title}</p>
                        <span className="ml-auto text-sm font-semibold text-plum/55">{p.minutes} min/day</span>
                      </div>
                      <p className="mt-1 text-[15px] leading-snug text-plum/70">{p.body}</p>
                      <XpChip active={pledgeId === p.id}>
                        <Star className="size-3.5" /> {p.boost.toFixed(1)}× XP boost
                      </XpChip>
                    </div>
                  </OptionCard>
                );
              })}
            </div>
          </Question>
        )}
      </main>

      {/* sticky CTA */}
      <footer className="fixed inset-x-0 bottom-0 border-t border-plum/8 bg-[#faf8fd]/90 backdrop-blur">
        <div className="mx-auto w-full max-w-[720px] px-4 py-4 sm:px-6 sm:py-5">
          <button
            type="button"
            disabled={!chosen || busy}
            onClick={next}
            className="btn-effect flex h-14 w-full items-center justify-center gap-2 rounded-[12px] bg-plum text-lg font-semibold text-white transition-[transform,background-color] hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-plum/15 disabled:text-plum/40 disabled:shadow-none"
          >
            {busy ? <><Spinner /> <span className="sr-only">Saving your choice</span></> : <>{chosen ? cta : "Make a choice to continue"}{chosen && <ArrowRight className="size-5" />}</>}
          </button>
        </div>
      </footer>
    </div>
  );
}

function Question({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <>
      <h1 className="mt-4 font-serif text-[30px] leading-[1.2] font-bold text-plum sm:text-[38px]">{title}</h1>
      <p className="mt-3 max-w-[540px] text-base leading-relaxed text-plum/70 sm:text-lg">{body}</p>
      <div className="mt-8">{children}</div>
    </>
  );
}

function OptionCard({
  selected,
  onSelect,
  badge,
  className,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  badge?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "relative flex w-full items-start gap-4 rounded-[16px] border-2 bg-white p-4 text-left transition-all duration-200 sm:p-5",
        "shadow-[0_2px_0_rgba(52,30,76,0.06)] hover:-translate-y-0.5 hover:border-plum/20",
        selected ? "border-gold bg-[#fffbea] shadow-[0_4px_0_#f4d03e]" : "border-plum/8",
        className,
      )}
    >
      {badge && (
        <span className="absolute -top-2.5 right-4 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-plum uppercase">
          {badge}
        </span>
      )}
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute top-4 right-4 grid size-6 place-items-center rounded-full border-2 transition",
          selected ? "border-gold bg-gold text-plum" : "border-plum/15",
          badge && "top-5",
        )}
      >
        {selected && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </button>
  );
}

function IconTile({ selected, children }: { selected: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-[12px] transition-colors",
        selected ? "bg-plum text-gold" : "bg-plum/6 text-plum/70",
      )}
    >
      {children}
    </span>
  );
}

function XpChip({ active, className, children }: { active: boolean; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
        active ? "bg-gold text-plum" : "bg-plum/6 text-plum/55",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Welcome({
  name,
  classTitle,
  xp,
  platform,
  pledge,
  onEnter,
}: {
  name?: string;
  classTitle: string;
  xp: number;
  platform: { id: PlatformId; title: string };
  pledge: { title: string; minutes: number };
  onEnter: () => void;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center overflow-hidden bg-[#faf8fd] px-4 pt-10 pb-10">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,81,169,0.18),transparent_65%)]" />
      <Logo blockColor="#341e4c" textColor="#341e4c" />

      <div className="step-in relative mt-12 w-full max-w-[520px] text-center">
        <div className="pop-in mx-auto grid size-28 place-items-center rounded-full bg-gold shadow-[0_8px_0_#d9b52a,0_20px_40px_rgba(244,208,62,0.45)]">
          <Award className="size-14 text-plum" strokeWidth={1.6} />
        </div>
        <p className="mt-8 text-sm font-semibold tracking-wide text-brand uppercase">Identity confirmed</p>
        <h1 className="mt-2 font-serif text-[32px] leading-tight font-bold text-plum sm:text-[40px]">
          {name ? `Welcome, ${name.split(" ")[0]}` : "Welcome to Estelle"}
        </h1>
        <p className="mt-3 text-lg text-plum/70">You&apos;re a Level 1 {classTitle}. Your journey begins now.</p>

        <div className="mt-8 grid gap-3 rounded-[20px] border border-plum/8 bg-white p-4 text-left shadow-[0_2px_0_rgba(52,30,76,0.06)]">
          <Row icon={<PlatformIcon id={platform.id} className="size-5" />} label="Platform" value={platform.title} />
          <Row icon={<Clock className="size-5" />} label="Daily pledge" value={`${pledge.title} · ${pledge.minutes} min`} />
        </div>

        <p className="mt-8 text-sm font-semibold text-plum/55">Starter rewards unlocked</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Reward icon={<Sparkles className="size-6 text-[#e0a800]" />} label="Experience" value={`+${xp} XP`} delay="0.15s" />
          <Reward icon={<Star className="size-6 text-brand" />} label="Unlocked" value="Level badge" delay="0.3s" />
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="btn-effect mt-10 flex h-14 w-full items-center justify-center gap-2 rounded-[12px] bg-plum text-lg font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Enter the path <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[12px] bg-plum/[0.03] px-4 py-3">
      <span className="grid size-9 place-items-center rounded-[10px] bg-white text-brand shadow-sm">{icon}</span>
      <span className="text-plum/60">{label}</span>
      <span className="ml-auto font-semibold text-plum">{value}</span>
    </div>
  );
}

function Reward({ icon, label, value, delay }: { icon: ReactNode; label: string; value: string; delay: string }) {
  return (
    <div className="pop-in flex items-center gap-3 rounded-[16px] border border-plum/8 bg-white p-4 text-left" style={{ animationDelay: delay }}>
      {icon}
      <div>
        <p className="text-xs text-plum/55">{label}</p>
        <p className="font-semibold text-plum">{value}</p>
      </div>
    </div>
  );
}
