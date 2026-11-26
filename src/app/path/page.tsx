import type { Metadata } from "next";
import { PathDashboard } from "@/components/app/path";

export const metadata: Metadata = { title: "Your path — Estelle" };

export default function PathPage() {
  return <PathDashboard />;
}
