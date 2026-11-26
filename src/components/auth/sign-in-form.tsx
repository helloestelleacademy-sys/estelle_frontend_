"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AuthShell,
  ContinueButton,
  Field,
  IconInput,
  OrDivider,
  PasswordInput,
  PlayerCard,
  SocialButtons,
  SwitchLink,
  TermsCheckbox,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Figma 168:540 (empty) → 168:732 (active: credentials filled, Player Card revealed, box ticked). */
export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();
  const active = EMAIL_RE.test(email) && password.length > 0;

  return (
    <AuthShell panel={active ? { left: 69, width: 922, height: 1352, border: 4 } : { left: 28, width: 982, height: 1436, border: 2 }}>
      <form
        className="flex w-full max-w-[561px] flex-col items-start gap-10 lg:gap-[62px]"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: POST to the estelle-main-backend sign-in endpoint, then continue on success.
          router.push("/path");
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

        {active && <PlayerCard name="Chinonyerem" level="Level 1 - Novice" avatar="/figma/auth/avatar.png" />}

        <TermsCheckbox checked={agreed} onChange={setAgreed} />
        <ContinueButton />

        <div className="flex w-full flex-col items-center gap-[40px]">
          <OrDivider />
          <SocialButtons />
        </div>
      </form>
    </AuthShell>
  );
}
