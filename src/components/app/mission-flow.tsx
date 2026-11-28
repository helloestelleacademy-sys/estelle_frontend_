"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ScreenLoader } from "@/components/ui/loading";
import { api, session, setAccount, ApiError } from "@/lib/api";
import { ArrowLeft, Award, Check, CheckCircle2, Circle, Clock, Gem, Link2, PenTool, Sparkles, Target, X, XCircle, Zap } from "lucide-react";
import { unitOne, type Profile } from "@/lib/journey";
import type { MissionContent } from "@/lib/missions";
import { cn } from "@/lib/utils";

type Phase = "brief" | "quiz" | "quizDone" | "task" | "taskDone";

export function MissionFlow({ missionId }: { missionId: string }) {
  const router = useRouter();
  const [loadError, setLoadError] = useState("");
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [content, setContent] = useState<MissionContent | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState<Phase>("brief");
  const [q, setQ] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [steps, setSteps] = useState<boolean[]>([]);
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");
  useEffect(() => { (async () => {
    try {
      const user = await session(); setAccount(user);
      const { profile } = await api<{profile: Profile}>("/auth/journey", {}, true);
      setProfile(profile);
      const result = await api<{content: MissionContent}>(`/auth/journey/content/${missionId}`, {}, true);
      setContent(result.content);
      const saved = profile.answers || []; setAnswers(saved); setQ(Math.min(saved.length, 2));
      setReady(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) router.replace("/sign-in");
      else if (err instanceof ApiError && err.status === 403) router.replace("/onboarding");
      else setLoadError("Unable to load your account. Please refresh and try again.");
    }
  })(); }, [router, missionId]);
  const current = profile;

  const index = unitOne.missions.findIndex((m) => m.id === missionId);
  const mission = unitOne.missions[index];



  if (!ready || !profile) return loadError ? <div className="min-h-dvh bg-[#faf8fd] p-8" role="alert">{loadError}</div> : <ScreenLoader label="Loading your mission" />;
  if (!mission || !content) {
    return (
      <Shell title="Mission" onBack={() => router.push("/path")}>
        <div className="py-20 text-center">
          <p className="font-serif text-2xl font-bold">This mission isn&apos;t open yet</p>
          <p className="mt-2 text-plum/60">Finish the missions before it on your path to unlock it.</p>
          <Link href="/path" className="mt-6 inline-flex rounded-[12px] bg-plum px-5 py-3 font-semibold text-white">
            Back to your path
          </Link>
        </div>
      </Shell>
    );
  }

  const questions = content.quiz.questions;
  const question = questions[q];
  const title = `Mission ${index + 1} – ${mission.title}`;

  /* ---------------- BRIEF ---------------- */
  if (phase === "brief") {
    return (
      <Shell title="Mission" onBack={() => router.push("/path")}>
        <div className="step-in text-center">
          <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">
            Mission {index + 1} of {unitOne.missions.length}
          </span>
          <div className="mx-auto mt-6 w-full max-w-[420px] rounded-[24px] border border-plum/8 bg-white px-6 py-8 shadow-[0_2px_0_rgba(52,30,76,0.06)]">
            <span className="pop-in mx-auto grid size-24 place-items-center rounded-[24px] bg-gradient-to-br from-brand to-[#9d6be0] text-white shadow-[0_8px_0_#4f3375]">
              <PenTool className="size-11" />
            </span>
            <span className="mt-5 inline-flex rounded-full bg-plum/6 px-3 py-1 text-xs font-semibold text-plum/70">{mission.category}</span>
            <h1 className="mt-3 font-serif text-[28px] leading-tight font-bold sm:text-[32px]">{mission.title}</h1>
          </div>
        </div>
        <section className="step-in mt-8" style={{ animationDelay: ".08s" }}>
          <Label>Objective</Label>
          <p className="mt-2 text-[17px] leading-relaxed text-plum/80">{mission.objective}</p>
          <Label className="mt-7">Rewards & details</Label>
          <div className="mt-3 flex flex-wrap gap-2">
            <Pill className="bg-gold/25">
              <Zap className="size-4" /> +{content.quiz.xp + content.task.xp} XP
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
          <ol className="mt-7 grid gap-2 text-sm text-plum/70">
            <StepLine n={1} label={`Knowledge check · ${questions.length} questions`} />
            <StepLine n={2} label="Action task · do it for real and share the link" />
          </ol>
        </section>
        <BottomBar>
          <PrimaryButton onClick={() => setPhase(current?.rewarded?.includes(`${missionId}:quiz`) ? "task" : "quiz")}>Begin mission</PrimaryButton>
        </BottomBar>
      </Shell>
    );
  }

  /* ---------------- QUIZ ---------------- */
  if (phase === "quiz") {
    const isLast = q === questions.length - 1;
    return (
      <Shell title={title} onBack={() => setPhase("brief")} xp={`+${content.quiz.xp} XP`}>
        <Progress label="Progress" value={q + (submitted ? 1 : 0)} max={questions.length} suffix={`${q + 1} / ${questions.length}`} />
        <div key={q} className="step-in mt-8">
          <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">Knowledge check</span>
          <h1 className="mt-3 text-[24px] leading-snug font-bold sm:text-[28px]">{question.prompt}</h1>
          <div className="mt-6 grid gap-3" role="radiogroup" aria-label={question.prompt}>
            {question.options.map((opt, i) => {
              const isAnswer = i === question.answer;
              const state = !submitted ? (picked === i ? "picked" : "idle") : isAnswer ? "right" : picked === i ? "wrong" : "muted";
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={picked === i}
                  disabled={submitted}
                  onClick={() => setPicked(i)}
                  className={cn(
                    "flex items-center gap-3 rounded-[14px] border-2 bg-white px-4 py-4 text-left text-[16px] leading-snug transition-all",
                    state === "idle" && "border-plum/8 hover:border-plum/20",
                    state === "picked" && "border-brand bg-brand/[0.05] text-brand",
                    state === "right" && "border-[#22c55e] bg-[#f0fdf4] text-[#166534]",
                    state === "wrong" && "border-[#ef4444] bg-[#fef2f2] text-[#991b1b]",
                    state === "muted" && "border-plum/6 text-plum/45",
                  )}
                >
                  <span className="flex-1">{opt}</span>
                  {state === "right" ? (
                    <CheckCircle2 className="size-6 shrink-0 text-[#22c55e]" />
                  ) : state === "wrong" ? (
                    <XCircle className="size-6 shrink-0 text-[#ef4444]" />
                  ) : (
                    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2", state === "picked" ? "border-brand" : "border-plum/15")}>
                      {state === "picked" && <span className="size-3 rounded-full bg-brand" />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {submitted && (
            <p className={cn("step-in mt-5 rounded-[12px] px-4 py-3 text-sm font-semibold", picked === question.answer ? "bg-[#f0fdf4] text-[#166534]" : "bg-[#fef2f2] text-[#991b1b]")}>
              {picked === question.answer ? "Nice — that's the one." : `Not quite. The best answer is: “${question.options[question.answer]}”`}
            </p>
          )}
        </div>
        {loadError && <p role="alert" className="mt-4 text-red-700">{loadError}</p>}
        <BottomBar>
          {!submitted ? (
            <PrimaryButton
              disabled={picked === null || busy}
              onClick={async () => {
                setBusy(true); setLoadError("");
                try {
                  const result = await api<{profile: Profile}>("/auth/journey/answer", {method: "PATCH", body: JSON.stringify({index: q, answer: picked})}, true);
                  setAnswers(result.profile.answers || []); setProfile(result.profile); setSubmitted(true);
                } catch { setLoadError("Could not save your answer. Please try again."); return; } finally { setBusy(false); }
                if (picked === question.answer) setCorrect((c) => c + 1);
              }}
            >
              {picked === null ? "Pick an answer" : "Submit answer"}
            </PrimaryButton>
          ) : (
            <PrimaryButton
              tone="gold"
              disabled={busy}
              onClick={async () => {
                if (isLast) {
                  setBusy(true); setLoadError("");
                  try {
                    const result = await api<{profile: Profile; correct: number}>("/auth/journey/quiz", {method: "POST", body: JSON.stringify({answers})}, true);
                    setProfile(result.profile); setCorrect(result.correct); setPhase("quizDone");
                  } catch { setLoadError("Could not save your quiz. Please try again."); } finally { setBusy(false); }
                } else {
                  setQ(q + 1);
                  setPicked(null);
                  setSubmitted(false);
                }
              }}
            >
              {isLast ? "Complete quiz" : "Next question"}
            </PrimaryButton>
          )}
        </BottomBar>
      </Shell>
    );
  }

  /* ---------------- QUIZ DONE ---------------- */
  if (phase === "quizDone") {
    return (
      <Celebrate
        title="Knowledge check complete!"
        body={`You got ${correct} of ${questions.length} right and earned your rewards.`}
        xp={content.quiz.xp}
        cta="Continue to action task"
        onCta={() => setPhase("task")}
      />
    );
  }

  /* ---------------- TASK ---------------- */
  const doneSteps = steps.filter(Boolean).length;
  const verified = phase === "taskDone" || !!current?.taskSubmitted;
  const pct = verified ? 100 : Math.round(((1 + doneSteps / content.task.steps.length) / 2) * 100);
  return (
    <Shell title={title} onBack={() => router.push("/path")} xp={`+${content.task.xp} XP`} xpIcon={<Gem className="size-4 text-sky-500" />}>
      <Progress label="Mission progress" value={pct} max={100} suffix={`${pct}%`} tone={verified ? "gold" : "brand"} />
      <p className="mt-2 text-xs text-plum/55">{verified ? "Task submitted · review pending" : "Knowledge check done · action task left"}</p>

      <section className="step-in relative mt-7 overflow-hidden rounded-[16px] border border-plum/8 bg-white p-5 pl-6">
        <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-brand to-[#a77de0]" />
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <span className="grid size-8 place-items-center rounded-full bg-brand/10 text-brand">
            <Target className="size-4" />
          </span>
          Your quest
        </h2>
        <p className="mt-3 leading-relaxed text-plum/75">{content.task.brief}</p>
        <ul className="mt-4 grid gap-1">
          {content.task.steps.map((s, i) => (
            <li key={s}>
              <label className="flex cursor-pointer items-start gap-3 rounded-[10px] px-2 py-2 text-[15px] text-plum/80 hover:bg-plum/[0.03]">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={!!steps[i] || verified}
                  disabled={verified}
                  onChange={(e) => setSteps((prev) => Object.assign([...prev], { [i]: e.target.checked }))}
                />
                {steps[i] || verified ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" /> : <Circle className="mt-0.5 size-5 shrink-0 text-brand/40" />}
                <span className={cn(steps[i] || verified ? "text-plum line-through decoration-plum/30" : "")}>{s}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {!verified ? (
        <form
          className="mt-6"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!/^https?:\/\/(www\.)?linkedin\.com\/(posts|feed\/update)\/\S+$/i.test(link.trim())) {
              setLinkError("That doesn't look like a LinkedIn post link. It should start with linkedin.com/posts/ or linkedin.com/feed/update/.");
              return;
            }
            setBusy(true); setLinkError("");
            try {
              const result = await api<{profile: Profile}>("/auth/journey/task", {method: "POST", body: JSON.stringify({link: link.trim()})}, true);
              setProfile(result.profile); setPhase("taskDone");
            } catch { setLinkError("Could not save your submission. Please try again."); } finally { setBusy(false); }
          }}
        >
          <label htmlFor="post-link" className="sr-only">
            {content.task.linkLabel}
          </label>
          <div className={cn("flex h-14 items-center gap-2 rounded-[12px] border-2 bg-white px-4 transition-colors focus-within:border-brand", linkError ? "border-[#ef4444]" : "border-plum/10")}>
            <Link2 className="size-5 shrink-0 text-plum/40" />
            <input
              id="post-link"
              type="url"
              inputMode="url"
              value={link}
              onChange={(e) => {
                setLink(e.target.value);
                setLinkError("");
              }}
              placeholder={content.task.linkLabel}
              className="h-full w-full bg-transparent text-[15px] outline-none placeholder:text-plum/35"
            />
          </div>
          {linkError && <p className="mt-2 text-sm text-[#b91c1c]">{linkError}</p>}
          <PrimaryButton className="mt-4" disabled={!link.trim() || busy}>
            Submit task
          </PrimaryButton>
          <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-brand/[0.06] px-4 py-2 text-sm font-semibold text-brand">
            <Sparkles className="size-4" /> Complete this task to earn +{content.task.xp} XP
          </p>
        </form>
      ) : (
        <div className="step-in mt-6">
          <p className="flex items-center gap-2 rounded-[12px] border border-[#86efac] bg-[#f0fdf4] px-4 py-4 font-semibold text-[#166534]">
            <CheckCircle2 className="size-5" /> Link submitted. Review is not available yet.
          </p>
          <PrimaryButton className="mt-6" onClick={() => router.push("/path")}>
            Back to your path
          </PrimaryButton>
        </div>
      )}
    </Shell>
  );
}

/* ---------------- shared pieces ---------------- */

function Shell({
  title,
  onBack,
  xp,
  xpIcon,
  children,
}: {
  title: string;
  onBack: () => void;
  xp?: string;
  xpIcon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#faf8fd] text-plum">
      <header className="sticky top-0 z-20 border-b border-plum/8 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[680px] items-center gap-3 px-4 sm:px-6">
          <button type="button" onClick={onBack} aria-label="Back" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-plum/5">
            <ArrowLeft className="size-5" />
          </button>
          <p className="min-w-0 flex-1 truncate text-center text-[15px] font-semibold">{title}</p>
          {xp ? (
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-gold bg-gold/15 px-3 py-1 text-sm font-bold text-[#a16207]">
              {xpIcon ?? <Zap className="size-4" />} {xp}
            </span>
          ) : (
            <Link href="/path" aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-plum/5">
              <X className="size-5" />
            </Link>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-[680px] px-4 pt-6 pb-36 sm:px-6 sm:pt-8">{children}</main>
    </div>
  );
}

function BottomBar({ children }: { children: ReactNode }) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-plum/8 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-[680px] px-4 py-4 sm:px-6">{children}</div>
    </footer>
  );
}

function PrimaryButton({
  tone = "plum",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "plum" | "gold" }) {
  return (
    <button
      type={props.onClick ? "button" : "submit"}
      {...props}
      className={cn(
        "btn-effect flex h-14 w-full items-center justify-center gap-2 rounded-[12px] text-lg font-semibold transition-[transform,background-color] hover:-translate-y-0.5",
        "disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-plum/10 disabled:text-plum/40 disabled:shadow-none",
        tone === "gold" ? "bg-gold text-plum shadow-[0_4px_0_#d9b52a]" : "bg-plum text-white",
        className,
      )}
    />
  );
}

function Progress({
  label,
  value,
  max,
  suffix,
  tone = "brand",
}: {
  label: string;
  value: number;
  max: number;
  suffix: string;
  tone?: "brand" | "gold";
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>{label}</span>
        <span className={tone === "gold" ? "text-[#a16207]" : "text-brand"}>{suffix}</span>
      </div>
      <span
        className="mt-2 block h-2.5 overflow-hidden rounded-full bg-plum/8"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemax={max}
        aria-label={label}
      >
        <span
          className={cn("block h-full rounded-full transition-[width] duration-500", tone === "gold" ? "bg-gold" : "bg-gradient-to-r from-brand to-[#a77de0]")}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </span>
    </div>
  );
}

function Celebrate({ title, body, xp, cta, onCta }: { title: string; body: string; xp: number; cta: string; onCta: () => void }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#faf8fd] px-4 text-plum">
      <div className="step-in w-full max-w-[440px] text-center">
        <span className="pop-in mx-auto grid size-24 place-items-center rounded-full bg-gold/30">
          <Sparkles className="size-11 text-[#d4a300]" />
        </span>
        <h1 className="mt-6 font-serif text-[30px] font-bold">{title}</h1>
        <p className="mt-2 text-plum/65">{body}</p>
        <div className="mt-8 rounded-[20px] border border-brand/15 bg-brand/[0.05] px-6 py-6">
          <p className="text-sm font-semibold text-brand">Total XP earned</p>
          <p className="pop-in mt-1 text-[44px] leading-none font-bold" style={{ animationDelay: ".2s" }}>
            +{xp}
          </p>
        </div>
        <PrimaryButton className="mt-8" onClick={onCta}>
          {cta}
        </PrimaryButton>
      </div>
    </div>
  );
}

function Label({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("text-xs font-semibold tracking-wide text-plum/50 uppercase", className)}>{children}</p>;
}

function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full bg-plum/6 px-3 py-1.5 text-sm font-semibold", className)}>{children}</span>;
}

function StepLine({ n, label }: { n: number; label: string }) {
  return (
    <li className="flex items-center gap-3 rounded-[12px] bg-white px-4 py-3">
      <span className="grid size-7 place-items-center rounded-full bg-plum text-xs font-bold text-white">{n}</span>
      {label}
      <Check className="ml-auto size-4 text-plum/20" />
    </li>
  );
}
