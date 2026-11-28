"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ScreenLoader } from "@/components/ui/loading";
import { api, session, setAccount, logout, ApiError } from "@/lib/api";
import { missionContent } from "@/lib/missions";
import { useRouter } from "next/navigation";
import {
  Award,
  Check,
  Clock,
  Compass,
  Flame,
  Gift,
  Lock,
  PenTool,
  ShoppingBag,
  Sparkles,
  Target,
  User,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { PlatformIcon } from "./icons";
import {
  LEVEL_XP,
  classes,
  platforms,
  pledges,
  unitOne,
  type Mission,
  type Profile,
} from "@/lib/journey";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Path", icon: Compass, href: "/path", ready: true },
  { label: "Skills", icon: Zap, href: "#", ready: false },
  { label: "Guild", icon: Users, href: "#", ready: false },
  { label: "Shop", icon: ShoppingBag, href: "#", ready: false },
  { label: "Profile", icon: User, href: "#", ready: false },
];

export function PathDashboard() {
  const router = useRouter();
  const [loadError, setLoadError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => { (async () => {
    try {
      const user = await session(); setAccount(user);
      const { profile } = await api<{profile: Profile}>("/auth/journey", {}, true);
      setProfile(profile);
      setAuthenticated(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) router.replace("/sign-in");
      else if (err instanceof ApiError && err.status === 403) router.replace("/onboarding");
      else setLoadError("Unable to load your account. Please refresh and try again.");
    }
  })(); }, [router]);
  const [open, setOpen] = useState<Mission | null>(null);

  useEffect(() => {
    if (authenticated && profile === null) router.replace("/onboarding");
  }, [authenticated, profile, router]);

  if (!authenticated || !profile) return loadError ? <div className="min-h-dvh bg-[#faf8fd] p-8" role="alert">{loadError}</div> : <ScreenLoader label="Loading your dashboard" />;

  const cls = classes.find((c) => c.id === profile.classId)!;
  const level = Math.floor(profile.xp / LEVEL_XP) + 1;
  const intoLevel = profile.xp % LEVEL_XP;
  const currentIndex = unitOne.missions.findIndex((m) => !profile.completed.includes(m.id));

  return (
    <div className="min-h-dvh bg-[#faf8fd] text-plum">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-[240px] flex-col border-r border-plum/8 bg-white px-4 py-7 lg:flex">
        <Link href="/" className="px-3" aria-label="Estelle home">
          <Logo blockColor="#341e4c" textColor="#341e4c" />
        </Link>
        <nav className="mt-10 grid gap-1">
          {nav.map(({ label, icon: Icon, href, ready }) => (
            <Link
              key={label}
              href={href}
              aria-current={label === "Path" ? "page" : undefined}
              aria-disabled={!ready}
              className={cn(
                "flex items-center gap-3 rounded-[12px] px-3 py-3 text-[15px] font-semibold transition-colors",
                label === "Path" ? "bg-brand/10 text-brand" : "text-plum/65 hover:bg-plum/5",
                !ready && "pointer-events-none",
              )}
            >
              <Icon className="size-5" />
              {label}
              {!ready && <span className="ml-auto rounded-full bg-plum/6 px-2 py-0.5 text-[10px] font-bold tracking-wide text-plum/45 uppercase">Soon</span>}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={async () => { try { await logout(); router.replace("/sign-in"); } catch { alert("Could not sign out. Please try again."); } }} className="mt-auto mb-4 rounded-xl border border-plum/15 px-4 py-3 text-left text-sm font-semibold hover:bg-plum/5">Sign out</button>
        <div className="rounded-[16px] bg-plum p-4 text-white">
          <p className="text-sm font-semibold">Explore the bundle</p>
          <p className="mt-1 text-xs leading-relaxed text-white/70">All 12 courses for ₦100,000.</p>
          <Link href="/#pricing" className="mt-3 inline-flex rounded-[10px] bg-gold px-3 py-1.5 text-xs font-bold text-plum">
            See pricing
          </Link>
        </div>
      </aside>

      <div className="lg:pl-[240px]">
        {/* Top stats bar (mobile + tablet) */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-plum/8 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <Avatar name={profile.name} level={level} />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold">{profile.name ?? "You"}</p>
            <p className="text-xs text-plum/55">{cls.title} path</p>
          </div>
          <button type="button" onClick={async () => { try { await logout(); router.replace("/sign-in"); } catch { alert("Could not sign out. Please try again."); } }} className="ml-auto shrink-0 text-xs font-semibold text-brand">Sign out</button>
          <div className="flex shrink-0 items-center gap-1 rounded-full border border-plum/8 bg-white px-1 py-1">
            <Stat icon={<Flame className="size-4 text-[#f97316]" />} value={profile.streak} label="day streak" />
            <Stat icon={<Sparkles className="size-4 text-[#e0a800]" />} value={profile.xp} label="XP" />
          </div>
        </header>

        <div className="mx-auto flex max-w-[1080px] gap-8 px-4 pt-6 pb-28 sm:px-6 lg:pt-10 lg:pb-16">
          {/* Center column */}
          <main className="min-w-0 flex-1">
            <DailyQuest mission={unitOne.missions[currentIndex]} onGo={() => setOpen(unitOne.missions[currentIndex])} />

            <section className="mt-6 rounded-[20px] bg-plum p-5 text-white sm:p-6">
              <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Unit 1</p>
              <h2 className="mt-1 font-serif text-2xl font-bold">{unitOne.title}</h2>
              <p className="mt-1 text-sm text-white/70">{unitOne.subtitle}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-white/70">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full rounded-full bg-gold" style={{ width: `${(profile.completed.length / unitOne.missions.length) * 100}%` }} />
                </span>
                {profile.completed.length}/{unitOne.missions.length} missions
              </div>
            </section>

            <PathMap missions={unitOne.missions} current={currentIndex} completed={profile.completed} onOpen={setOpen} />
          </main>

          {/* Right rail (desktop) */}
          <aside className="hidden w-[320px] shrink-0 flex-col gap-4 lg:flex">
            <div className="flex items-center gap-3 rounded-[16px] border border-plum/8 bg-white p-4">
              <Avatar name={profile.name} level={level} />
              <div className="min-w-0">
                <p className="truncate font-semibold">{profile.name ?? "You"}</p>
                <p className="text-xs text-plum/55">{cls.title} path</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <Stat icon={<Flame className="size-4 text-[#f97316]" />} value={profile.streak} label="day streak" />
                <Stat icon={<Sparkles className="size-4 text-[#e0a800]" />} value={profile.xp} label="XP" />
              </div>
            </div>

            <Card title={`Level ${level} ${cls.title}`} icon={<Award className="size-5 text-brand" />}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-plum/60">To Level {level + 1}</span>
                <span className="font-semibold">
                  {intoLevel} / {LEVEL_XP} XP
                </span>
              </div>
              <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-plum/8">
                <span className="block h-full rounded-full bg-gradient-to-r from-brand to-[#a77de0]" style={{ width: `${(intoLevel / LEVEL_XP) * 100}%` }} />
              </span>
            </Card>

            <Card title="Streak" icon={<Flame className="size-5 text-[#f97316]" />}>
              <p className="text-sm text-plum/60">
                {profile.streak === 0 ? "Finish a mission today to start your streak." : `${profile.streak} days in a row. Keep it going.`}
              </p>
              <WeekDots streak={profile.streak} />
            </Card>

            <Card title="Your setup" icon={<Target className="size-5 text-brand" />}>
              <dl className="grid gap-2 text-sm">
                <SetupRow label="Platform">
                  <PlatformIcon id={profile.platformId} className="size-4" /> {platforms.find((p) => p.id === profile.platformId)?.title}
                </SetupRow>
                <SetupRow label="Daily pledge">
                  {pledges.find((p) => p.id === profile.pledgeId)?.minutes} min/day
                </SetupRow>
              </dl>
              <Link href="/onboarding" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
                Change
              </Link>
            </Card>
          </aside>
        </div>
      </div>

      {/* Bottom tabs (mobile + tablet) */}
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-plum/8 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        {nav.map(({ label, icon: Icon, href, ready }) => (
          <Link
            key={label}
            href={href}
            aria-current={label === "Path" ? "page" : undefined}
            aria-disabled={!ready}
            className={cn(
              "flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold",
              label === "Path" ? "text-brand" : "text-plum/45",
              !ready && "pointer-events-none",
            )}
          >
            <Icon className="size-[22px]" />
            {label}
          </Link>
        ))}
      </nav>

      {open && <MissionSheet mission={open} completed={profile.completed.includes(open.id)} onClose={() => setOpen(null)} />}
    </div>
  );
}

function DailyQuest({ mission, onGo }: { mission?: Mission; onGo: () => void }) {
  if (!mission) return null;
  return (
    <section className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-brand to-[#5b3a86] p-5 text-white sm:p-6">
      <div aria-hidden className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10" />
      <div className="relative flex items-center gap-4">
        <span className="float-y grid size-12 shrink-0 place-items-center rounded-full bg-gold text-plum shadow-[0_4px_0_#d9b52a]">
          <Sparkles className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Daily quest</p>
          <p className="mt-0.5 truncate text-lg font-semibold">{mission.title}</p>
          <p className="text-sm text-white/70">+{mission.xp} XP · ~{mission.minutes} min</p>
        </div>
        <button
          type="button"
          onClick={onGo}
          className="shrink-0 rounded-[12px] bg-gold px-5 py-2.5 font-bold text-plum shadow-[0_4px_0_#d9b52a] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
        >
          Go
        </button>
      </div>
    </section>
  );
}

/** Duolingo-style winding path: nodes zig-zag, a reward chest sits mid-unit. */
function PathMap({
  missions,
  current,
  completed,
  onOpen,
}: {
  missions: Mission[];
  current: number;
  completed: string[];
  onOpen: (m: Mission) => void;
}) {
  const offsets = [0, -70, -100, -40, 50, 90];
  return (
    <ol className="relative mx-auto mt-10 flex max-w-[420px] flex-col items-center gap-8 pb-6">
      {missions.map((m, i) => {
        const done = completed.includes(m.id);
        const isCurrent = i === current;
        const locked = !done && !isCurrent;
        return (
          <li key={m.id} className="flex flex-col items-center" style={{ transform: `translateX(clamp(-56px, ${offsets[i % offsets.length]}px, 56px))` }}>
            {i === 3 && (
              <div className="mb-8 grid size-16 place-items-center rounded-[18px] bg-plum/8 text-plum/35" title="Reward chest — unlocks after Build Your Voice">
                <Gift className="size-8" />
              </div>
            )}
            {isCurrent && (
              <span className="float-y mb-3 rounded-[10px] border-2 border-plum/10 bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-brand uppercase shadow-sm">
                Start
              </span>
            )}
            <button
              type="button"
              disabled={locked}
              onClick={() => onOpen(m)}
              aria-label={`${m.title}${locked ? " (locked)" : done ? " (completed)" : ""}`}
              className={cn(
                "relative grid size-[76px] place-items-center rounded-full transition-transform active:translate-y-1",
                isCurrent && "node-pulse bg-brand text-white shadow-[0_6px_0_#4f3375] hover:-translate-y-0.5",
                done && "bg-gold text-plum shadow-[0_6px_0_#d9b52a]",
                locked && "cursor-not-allowed bg-[#e9e4ef] text-plum/30 shadow-[0_6px_0_#d6cfe0]",
              )}
            >
              {done ? <Check className="size-8" strokeWidth={3} /> : locked ? <Lock className="size-7" /> : <PenTool className="size-8" />}
            </button>
            <p className={cn("mt-3 max-w-[160px] text-center text-sm font-semibold", locked ? "text-plum/40" : "text-plum")}>{m.title}</p>
          </li>
        );
      })}
    </ol>
  );
}

function MissionSheet({ mission, completed, onClose }: { mission: Mission; completed: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-plum/40 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mission-title"
        onClick={(e) => e.stopPropagation()}
        className="step-in w-full max-w-[480px] rounded-t-[24px] bg-white p-6 sm:rounded-[24px]"
      >
        <div className="flex items-start justify-between">
          <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">{mission.category}</span>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-plum/5">
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-[18px] bg-gradient-to-br from-brand to-[#9d6be0] text-white shadow-[0_6px_0_#4f3375]">
            <PenTool className="size-8" />
          </span>
          <h3 id="mission-title" className="font-serif text-2xl leading-tight font-bold">
            {mission.title}
          </h3>
        </div>
        {mission.objective && (
          <>
            <p className="mt-5 text-xs font-semibold tracking-wide text-plum/50 uppercase">Objective</p>
            <p className="mt-1.5 leading-relaxed text-plum/80">{mission.objective}</p>
          </>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <Pill className="bg-gold/25">
            <Zap className="size-4" /> +{mission.xp} XP
          </Pill>
          {mission.badge && (
            <Pill>
              <Award className="size-4 text-brand" /> {mission.badge}
            </Pill>
          )}
          <Pill>
            <Clock className="size-4" /> ~{mission.minutes} min
          </Pill>
        </div>
        {missionContent[mission.id] ? (
          <Link
            href={`/path/mission/${mission.id}`}
            className="btn-effect mt-6 flex h-14 w-full items-center justify-center rounded-[12px] bg-plum text-lg font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            {completed ? "Replay mission" : "Begin mission"}
          </Link>
        ) : (
          <p className="mt-6 rounded-[12px] bg-plum/5 px-4 py-4 text-center text-sm font-semibold text-plum/60">This mission&apos;s content is on its way.</p>
        )}
      </div>
    </div>
  );
}

function Avatar({ name, level }: { name?: string; level: number }) {
  return (
    <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-[#a77de0] text-lg font-bold text-white">
      {(name ?? "E").charAt(0).toUpperCase()}
      <span className="absolute -right-1 -bottom-1 rounded-full border-2 border-white bg-gold px-1.5 text-[10px] font-bold text-plum">Lv.{level}</span>
    </span>
  );
}

function Stat({ icon, value, label }: { icon: ReactNode; value: number; label: string }) {
  return (
    <span className="flex items-center gap-1 rounded-full px-2 py-1 text-sm font-bold" title={`${value} ${label}`}>
      {icon}
      {value}
      <span className="sr-only">{label}</span>
    </span>
  );
}

function Card({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[16px] border border-plum/8 bg-white p-4">
      <h3 className="mb-3 flex items-center gap-2 font-semibold">
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

function WeekDots({ streak }: { streak: number }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const today = (new Date().getDay() + 6) % 7;
  return (
    <div className="mt-3 flex justify-between">
      {days.map((d, i) => {
        const lit = i <= today && i > today - streak;
        return (
          <span key={i} className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "grid size-8 place-items-center rounded-full border-2",
                lit ? "border-[#f97316] bg-[#f97316] text-white" : i === today ? "border-[#f97316]/50 border-dashed" : "border-plum/10",
              )}
            >
              {lit && <Flame className="size-4" />}
            </span>
            <span className={cn("text-[11px] font-semibold", i === today ? "text-plum" : "text-plum/40")}>{d}</span>
          </span>
        );
      })}
    </div>
  );
}

function SetupRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-plum/60">{label}</dt>
      <dd className="flex items-center gap-1.5 font-semibold">{children}</dd>
    </div>
  );
}

function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full bg-plum/6 px-3 py-1.5 text-sm font-semibold", className)}>{children}</span>;
}
