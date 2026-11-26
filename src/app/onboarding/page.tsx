import type { Metadata } from "next";
import { Onboarding } from "@/components/app/onboarding";

export const metadata: Metadata = { title: "Set up your journey — Estelle" };

export default function OnboardingPage() {
  return <Onboarding />;
}
