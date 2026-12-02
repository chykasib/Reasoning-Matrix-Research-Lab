import type { Metadata } from "next";
import LegalView, { legalTitle } from "@/components/ui/LegalView";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await legalTitle("terms")) ?? "terms" };
}

export default function Page() {
  return <LegalView slug="terms" />;
}
