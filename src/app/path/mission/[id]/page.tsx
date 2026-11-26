import type { Metadata } from "next";
import { Suspense } from "react";
import { MissionFlow } from "@/components/app/mission-flow";
import { unitOne } from "@/lib/journey";

export function generateStaticParams() {
  return unitOne.missions.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: PageProps<"/path/mission/[id]">): Promise<Metadata> {
  const { id } = await params;
  const m = unitOne.missions.find((x) => x.id === id);
  return { title: `${m?.title ?? "Mission"} — Estelle` };
}

export default function MissionPage({ params }: PageProps<"/path/mission/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#faf8fd]" />}>
      {params.then(({ id }) => (
        <MissionFlow missionId={id} />
      ))}
    </Suspense>
  );
}
