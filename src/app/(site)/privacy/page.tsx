import type { Metadata } from "next";
import LegalView, { legalTitle } from "@/components/ui/LegalView";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await legalTitle("privacy")) ?? "privacy" };
}

export default function Page() {
  return <LegalView slug="privacy" />;
}
