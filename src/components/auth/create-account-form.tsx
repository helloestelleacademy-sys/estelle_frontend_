"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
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

const plumBorder = "border-plum";

/** Figma 168:622 */
export function CreateAccountForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  return (
    <AuthShell panel={{ left: 16, width: 1050, height: 1536, border: 2 }}>
      <form
        className="flex w-full max-w-[568px] flex-col items-center gap-[34px]"
        onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); setError("");
          const form = new FormData(e.currentTarget); const names = String(form.get("name") || "").trim().split(/\s+/);
          if (names.length < 2) { setError("Please enter your first and last name."); setBusy(false); return; }
          try {
            await api("/auth/register", {method: "POST", body: JSON.stringify({firstName: names[0], lastName: names.slice(1).join(" "), email: form.get("email"), password: form.get("password"), phoneNo: form.get("phone")})});
            router.push("/sign-in?registered=1");
          } catch (err) { setError(err instanceof Error ? err.message : "Registration failed."); } finally { setBusy(false); }
        }}
      >
        <h1 className="w-full text-center text-[32px] leading-[1.2] font-semibold text-plum sm:text-[40px]">Create Account</h1>
        <SwitchLink prompt="Already have an account?" href="/sign-in" label="Sign in" className="justify-center" />
        <SocialButtons />

        <div className="flex w-full flex-col gap-[22px]">
          <div className="lg:w-[563px]">
            <OrDivider />
          </div>
          <div className="flex w-full flex-col gap-10 lg:w-[561px] lg:gap-[76px]">
            <div className="flex w-full flex-col gap-8 lg:gap-[45px]">
              <Field label="Full Name" htmlFor="name">
                <IconInput id="name" name="name" autoComplete="name" required icon="/figma/auth/user-circle.svg" borderClass={plumBorder} placeholder="Designer, Chinonyerem" />
              </Field>
              <Field label="Email Address" gap={37} htmlFor="email">
                <IconInput
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  icon="/figma/auth/envelope.svg"
                  borderClass={plumBorder}
                  className="gap-[15px]"
                  placeholder="designer.chinonyerem@gmail.com"
                />
              </Field>
              <Field label="Phone Number" gap={37} htmlFor="phone">
                <IconInput
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  icon="/figma/auth/phone.svg"
                  iconSize={20}
                  borderClass={plumBorder}
                  className="gap-[10px]"
                  placeholder="+234 817 8887 98"
                />
              </Field>
              <Field label="Password" gap={37} htmlFor="password">
                <PasswordInput id="password" name="password" autoComplete="new-password" required placeholder="••••••••••••" borderClass={plumBorder} />
              </Field>
            </div>
            <TermsCheckbox checked={agreed} onChange={setAgreed} />
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <ContinueButton disabled={busy} loading={busy} />
          </div>
        </div>
      </form>
    </AuthShell>
  );
}
