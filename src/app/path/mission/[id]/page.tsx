import type { Metadata } from "next";
import { Suspense } from "react";
import { ScreenLoader } from "@/components/ui/loading";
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
    <Suspense fallback={<ScreenLoader label="Loading your mission" />}>
      {params.then(({ id }) => (
        <MissionFlow missionId={id} />
      ))}
    </Suspense>
  );
}
