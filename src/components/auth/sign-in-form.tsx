"use client";

import { useState } from "react";
import { login, api, setAccount } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import {
  AuthShell,
  ContinueButton,
  Field,
  IconInput,
  OrDivider,
  PasswordInput,
  SocialButtons,
  SwitchLink,
  TermsCheckbox,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Figma 168:540 (empty) → 168:732 (active: credentials filled, Player Card revealed, box ticked). */
export function SignInForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();
  const active = EMAIL_RE.test(email) && password.length > 0;

  return (
    <AuthShell panel={active ? { left: 69, width: 922, height: 1352, border: 4 } : { left: 28, width: 982, height: 1436, border: 2 }}>
      <form
        className="flex w-full max-w-[561px] flex-col items-start gap-10 lg:gap-[62px]"
        onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); setError("");
          try {
            const user = await login(email, password); setAccount(user);
            const result = await api<{onboarding: {completedAt?: string} | null}>("/auth/onboarding", {}, true);
            toast.add({ title: "Logged in successfully", type: "success" });
            router.push(result.onboarding?.completedAt ? "/path" : "/onboarding");
          } catch (err) { setError(err instanceof Error ? err.message : "Sign in failed."); } finally { setBusy(false); }
        }}
      >
        <h1 className="w-full text-center text-[32px] leading-[1.2] font-semibold text-plum sm:text-[40px]">Sign in</h1>
        <SwitchLink prompt="Don’t have an account?" href="/create-account" label="Create an account" />

        <Field label="Email address" labelClass="text-[#303030]" htmlFor="email">
          <IconInput
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            icon={active ? "/figma/auth/envelope-active.svg" : "/figma/auth/envelope.svg"}
            placeholder="designer.chinonyerem@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field label="Password" labelClass="text-[#303030]" gap={37} htmlFor="password">
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            required
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>



        <TermsCheckbox checked={agreed} onChange={setAgreed} />
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <ContinueButton disabled={busy} loading={busy} />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <OrDivider />
          <SocialButtons />
        </div>
      </form>
    </AuthShell>
  );
}
