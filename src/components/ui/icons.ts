import { Award, Bot, Brain, BookOpen, Eye, Lightbulb, MessageSquare, Sparkles, Target, Users, type LucideIcon } from "lucide-react";

// Icon names used in data (placeholder.ts now, MongoDB later) map to components here.
export const areaIcons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  brain: Brain,
  message: MessageSquare,
  eye: Eye,
  users: Users,
  bot: Bot,
  target: Target,
  lightbulb: Lightbulb,
  award: Award,
  book: BookOpen,
};
