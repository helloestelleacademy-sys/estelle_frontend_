/**
 * Estelle journey config — the choices made in onboarding and the missions on the Path.
 * Copy and numbers come from the Figma onboarding/dashboard frames (Onboarding/Mobile, Dashboard/Task).
 * Until the backend serves this, it lives here and the user's answers are kept in localStorage.
 */

export type ClassId = "student" | "creator" | "founder";
export type LevelId = "novice" | "apprentice" | "master";
export type PlatformId = "linkedin" | "x" | "instagram" | "tiktok";
export type PledgeId = "casual" | "regular" | "hardcore";

export const classes: { id: ClassId; title: string; role: string; body: string; xp: number; recommended?: boolean }[] = [
  { id: "student", title: "Student", role: "Job Seeker", body: "Build your professional brand and land your dream role.", xp: 50 },
  { id: "creator", title: "Creator", role: "Audience Builder", body: "Grow your following and monetize your personal brand.", xp: 75, recommended: true },
  { id: "founder", title: "Founder", role: "Lead Generator", body: "Attract clients and establish thought leadership.", xp: 100 },
];

export const levels: { id: LevelId; title: string; body: string; multiplier: number }[] = [
  { id: "novice", title: "Novice", body: "New to the realm. Learn the basics at a steady pace with guided tutorials.", multiplier: 1 },
  { id: "apprentice", title: "Apprentice", body: "Familiar with the concepts. Skip the basics and earn bonus experience.", multiplier: 1.5 },
  { id: "master", title: "Master", body: "A seasoned veteran. Face tougher challenges for maximum rewards.", multiplier: 2 },
];

export const platforms: { id: PlatformId; title: string }[] = [
  { id: "linkedin", title: "LinkedIn" },
  { id: "x", title: "X / Twitter" },
  { id: "instagram", title: "Instagram" },
  { id: "tiktok", title: "TikTok" },
];

export const pledges: { id: PledgeId; title: string; body: string; minutes: number; boost: number }[] = [
  { id: "casual", title: "Casual", body: "Perfect for building a gentle, sustainable daily habit.", minutes: 5, boost: 1 },
  { id: "regular", title: "Regular", body: "Steady progress. The sweet spot for most dedicated users.", minutes: 15, boost: 1.5 },
  { id: "hardcore", title: "Hardcore", body: "Maximum growth. For those truly dedicated to mastery.", minutes: 30, boost: 2.5 },
];

export type Mission = {
  id: string;
  title: string;
  category: string;
  objective: string;
  xp: number;
  badge: string;
  minutes: number;
};

/**
 * Unit 1 of the Creator path, as on the Figma Path screen.
 * Only "Craft Your Creator Bio" has a full brief in Figma; the others still need objectives from the content team.
 * Student and Founder paths are not designed yet — they show this unit until their missions exist.
 */
export const unitOne = {
  title: "Creator Foundations",
  subtitle: "Shape the identity people will remember",
  missions: [
    {
      id: "craft-your-creator-bio",
      title: "Craft Your Creator Bio",
      category: "Personal Branding",
      objective:
        "Write a compelling creator bio that captures your unique voice, expertise, and value proposition. This bio will become the foundation of your personal brand across platforms.",
      xp: 40,
      badge: "Bio Builder",
      minutes: 5,
    },
    { id: "define-your-niche", title: "Define Your Niche", category: "Positioning", objective: "", xp: 40, badge: "", minutes: 5 },
    { id: "build-your-voice", title: "Build Your Voice", category: "Content", objective: "", xp: 40, badge: "", minutes: 5 },
    { id: "launch-strategy", title: "Launch Strategy", category: "Growth", objective: "", xp: 40, badge: "", minutes: 5 },
    { id: "go-live", title: "Go Live", category: "Publishing", objective: "", xp: 40, badge: "", minutes: 5 },
  ] satisfies Mission[],
};

/** XP needed to finish each level (game config; adjust with the product team). */
export const LEVEL_XP = 200;

export type Profile = {
  name?: string;
  classId: ClassId;
  levelId: LevelId;
  platformId: PlatformId;
  pledgeId: PledgeId;
  xp: number;
  completed: string[];
  streak: number;
  /** yyyy-mm-dd of the last day a mission step was finished (drives the streak). */
  lastActive?: string;
  /** Mission steps already rewarded, e.g. "craft-your-creator-bio:quiz", so XP is never paid twice. */
  rewarded?: string[];
};

function dayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

/** Pays XP once per step, bumps the streak once per day, and marks the mission done when its task is verified. */
export function recordProgress(p: Profile, missionId: string, step: "quiz" | "task", xp: number): Profile {
  const key = `${missionId}:${step}`;
  if (p.rewarded?.includes(key)) return p;
  const today = dayKey();
  const yesterday = dayKey(new Date(Date.now() - 864e5));
  const streak = p.lastActive === today ? p.streak : p.lastActive === yesterday ? p.streak + 1 : 1;
  return {
    ...p,
    xp: p.xp + xp,
    streak,
    lastActive: today,
    rewarded: [...(p.rewarded ?? []), key],
    completed: step === "task" && !p.completed.includes(missionId) ? [...p.completed, missionId] : p.completed,
  };
}

const KEY = "estelle.profile";

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage blocked — the session still works in memory */
  }
}

export function saveName(name: string) {
  try {
    localStorage.setItem("estelle.name", name);
  } catch {}
}

export function loadName(): string | undefined {
  try {
    return localStorage.getItem("estelle.name") || undefined;
  } catch {
    return undefined;
  }
}
