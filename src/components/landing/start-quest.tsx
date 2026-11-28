"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/components/ui/loading";
import * as A from "@/lib/assets";

export function StartQuestForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <form className="mt-8 lg:mt-[61px] lg:ml-[5px]" onSubmit={async (event) => {
      event.preventDefault();
      if (busy) return;
      const email = String(new FormData(event.currentTarget).get("email") || "").trim();
      if (email) {
        setBusy(true);
        try {
          await api("/newsletter/subscribe", { method: "POST", body: JSON.stringify({ email }), signal: AbortSignal.timeout(10000) });
          toast.add({ title: "You’re subscribed to the newsletter", type: "success" });
        } catch {
          toast.add({ title: "Newsletter signup didn’t work", description: "You can still create your account.", type: "error" });
        } finally { setBusy(false); }
      }
      router.push("/create-account");
    }}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-[24px]">
        <label className="flex h-[60px] w-full items-center gap-[10px] rounded-[12px] border-2 border-plum/50 pl-[24px] pr-4 sm:min-w-0 sm:flex-1 lg:max-w-[441px]">
          <img src={A.imgEnvelopeSimple} alt="" width={32} height={32} className="size-8 shrink-0" />
          <span className="sr-only">Email address for newsletter (optional)</span>
          <input type="email" name="email" autoComplete="email" placeholder="Email Address" aria-describedby="quest-email-note" className="w-full bg-transparent text-lg text-plum outline-none placeholder:text-plum/50 sm:text-[21.642px]" />
        </label>
        <button type="submit" disabled={busy} className="btn-effect flex h-[60px] shrink-0 items-center justify-center gap-2 rounded-[10.251px] bg-gold px-10 text-lg font-medium text-plum transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-[201px] sm:text-[21.642px]">
          {busy ? <><Spinner /> <span className="sr-only">Saving your email</span></> : "Start Quest"}
        </button>
      </div>
      <p id="quest-email-note" className="mt-3 text-sm leading-relaxed text-plum/70">Email is optional. If you enter it, you’ll also join our newsletter.</p>
    </form>
  );
}
