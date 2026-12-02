export const NEWS_CATEGORIES = [
  "Publication",
  "Achievement",
  "Announcement",
] as const;
export const BLOG_CATEGORIES = [
  "Explainable AI",
  "NLP",
  "Computer Vision",
  "Human-AI Interaction",
  "Generative AI",
  "Agentic AI",
] as const;
export const PUB_TYPES = ["Preprint", "Journal", "Conference"] as const;
export const TEAM_GROUPS = [
  "Founder",
  "Co-Founder",
  "Coordinator",
  "Advisor",
  "Research Associate",
  "Lead Researcher",
  "Researcher",
  "Research Assistant",
  "Research Intern",
  "Student Researcher",
  "Our Collaborators",
  "Lab Alumni",
] as const;
export const ICONS = [
  "sparkles",
  "brain",
  "message",
  "eye",
  "users",
  "bot",
  "target",
  "lightbulb",
  "award",
  "book",
] as const;
export const COLORS = [
  "blue",
  "purple",
  "green",
  "orange",
  "pink",
  "indigo",
] as const;
export const SOCIAL_KEYS = [
  "facebook",
  "x",
  "linkedin",
  "instagram",
  "github",
  "youtube",
] as const;
export const LEGAL_SLUGS = ["privacy", "terms", "legal"] as const;

// Full class names so Tailwind can see them.
export const gradients: Record<string, string> = {
  blue: "from-sky-500 to-blue-500",
  purple: "from-fuchsia-500 to-purple-500",
  green: "from-emerald-400 to-green-500",
  orange: "from-orange-400 to-amber-500",
  pink: "from-pink-500 to-rose-500",
  indigo: "from-blue-500 to-indigo-500",
};
