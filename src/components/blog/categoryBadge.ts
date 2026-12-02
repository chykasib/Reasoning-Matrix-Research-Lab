import type { BlogCategory } from "@/lib/types";

// Dark enough backgrounds so the white badge text stays readable.
export const badgeCls: Record<BlogCategory, string> = {
  "Explainable AI": "bg-sky-700",
  NLP: "bg-emerald-700",
  "Computer Vision": "bg-fuchsia-700",
  "Human-AI Interaction": "bg-orange-700",
  "Generative AI": "bg-pink-700",
  "Agentic AI": "bg-indigo-700",
};

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
