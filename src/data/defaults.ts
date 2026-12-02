// PLACEHOLDER CONTENT.
// Used (1) by `npm run seed` to fill an empty database and (2) as a fallback when the database is not reachable.
// After seeding, edit everything from /admin.
import type { TEAM_GROUPS } from "../lib/constants";

type Group = (typeof TEAM_GROUPS)[number];
const para = (n: number) =>
  Array.from(
    { length: n },
    (_, i) =>
      `Placeholder paragraph ${i + 1}. Replace this with the real text. Blank lines start a new paragraph.`,
  ).join("\n\n");

const people = (
  group: Group,
  base: string,
  n: number,
  role: string,
  contact = true,
) =>
  Array.from({ length: n }, (_, i) => {
    const slug = `${base.toLowerCase().replace(/\s+/g, "-")}-${i + 1}`;
    return {
      name: `${base} ${i + 1}`,
      group,
      role,
      order: i,
      ...(contact ? { email: `${slug}@example.com`, github: "#" } : {}),
    };
  });

const card = (title: string, icon: string, color: string) => ({
  title,
  icon,
  color,
  text: "Placeholder text. Explain this in one or two sentences.",
});

export const defaults: Record<string, unknown> = {
  site: {
    name: "Reasoning Matrix Research Lab",
    logoUrl: "/images/lab.png",
    description:
      "A research lab that blends deep research with pragmatic deployment to build transparent, reliable AI for real-world impact.",
    programLabel: "Your Program",
    programHref: "/open-positions",
    heroTitle: "Building the future of",
    heroHighlight: "Trustworthy AI",
    heroPhrases: [
      "Computer Vision",
      "Explainable AI",
      "Natural Language Processing",
      "Generative AI",
    ],
    heroDescription:
      "We develop AI systems that are transparent, interpretable, and aligned with human values, from foundational research to real-world deployment.",
    email: "info@example.com",
    responseTime: "We typically respond within 24-48 hours.",
    offices: [
      { label: "Main Office", address: "Chattogram, Bangladesh" },
      // { label: "Second Office", address: "456 Sample Road, City, Country" },
    ],
    phones: [
      { label: "Main", number: "+880 1846-200413" },
      { label: "Second", number: "+880 1882-825131" },
    ],
    paperStats: [
      { label: "Finished", count: 2, detail: "Conference" },
      { label: "Under review", count: 6, detail: "Conference" },
      { label: "Under review", count: 3, detail: "Journal" },
      { label: "Ongoing work", count: 3, detail: "Conference & Journal" },
    ],
    socials: [
      { key: "facebook", href: "#" },
      { key: "x", href: "#" },
      { key: "linkedin", href: "#" },
      { key: "instagram", href: "#" },
      { key: "github", href: "#" },
    ],
  },
  about: {
    headline: "Placeholder headline,",
    highlight: "guided by trust",
    description:
      "Placeholder: two or three sentences on what the lab does and why it matters.",
    cards: [
      card("Our Philosophy", "target", "blue"),
      card("What Drives Us", "eye", "purple"),
    ],
    values: [
      card("Innovation", "lightbulb", "blue"),
      card("Collaboration", "users", "green"),
      card("Excellence", "award", "purple"),
      card("Open Science", "book", "orange"),
    ],
    ctaTitle: "Join Our Research Community",
    ctaText:
      "We are always looking for talented researchers, collaborators, and partners who share our vision for transparent and responsible AI.",
  },
  areas: [
    {
      title: "Generative AI",
      slug: "generative-ai",
      icon: "sparkles",
      color: "blue",
      order: 0,
      summary:
        "Training large-scale generative models for text, images, and structured data, from diffusion models to autoregressive transformers.",
      tags: ["Diffusion", "LLM", "GANs"],
    },
    {
      title: "Explainable AI",
      slug: "explainable-ai",
      icon: "brain",
      color: "purple",
      order: 1,
      summary:
        "Interpretability methods, such as SHAP, attention visualization, and concept-based explanations, that make black-box models auditable.",
      tags: ["SHAP", "Interpretability", "Trust"],
    },
    {
      title: "Natural Language Processing",
      slug: "natural-language-processing",
      icon: "message",
      color: "green",
      order: 2,
      summary:
        "Building and fine-tuning language models for understanding, generation, and reasoning across languages.",
      tags: ["Transformers", "RAG", "Embeddings"],
    },
    {
      title: "Computer Vision",
      slug: "computer-vision",
      icon: "eye",
      color: "orange",
      order: 3,
      summary:
        "Detection, segmentation, and classification for real-world imagery, including medical and aerial images.",
      tags: ["Detection", "Segmentation", "Medical imaging"],
    },
    {
      title: "Human-AI Interaction",
      slug: "human-ai-interaction",
      icon: "users",
      color: "pink",
      order: 4,
      summary:
        "Studying how people read, trust, and correct AI output, so explanations are designed for the person using them.",
      tags: ["User studies", "Trust", "Interfaces"],
    },
    {
      title: "Agentic AI",
      slug: "agentic-ai",
      icon: "bot",
      color: "indigo",
      order: 5,
      summary:
        "Systems that plan and act over multiple steps, with logs and checks that let a person follow what the agent did.",
      tags: ["Agents", "Tool use", "Evaluation"],
    },
  ],
  news: [
    {
      title: "Placeholder: review paper accepted in a journal",
      date: "2026-05-14",
      category: "Publication",
      summary: "",
    },
    {
      title: "Placeholder: paper accepted at a conference",
      date: "2026-05-02",
      category: "Achievement",
      summary: "",
    },
    {
      title: "Placeholder: paper accepted in a journal",
      date: "2026-03-20",
      category: "Achievement",
      summary: "One sentence describing the paper, shown under the headline.",
    },
    {
      title: "Placeholder: new project funded",
      date: "2026-02-10",
      category: "Announcement",
      summary: "",
    },
    {
      title: "Placeholder: preprint posted online",
      date: "2025-11-18",
      category: "Publication",
      summary: "",
    },
    {
      title: "Placeholder: team member wins a best-paper award",
      date: "2025-08-07",
      category: "Achievement",
      summary: "",
    },
    {
      title: "Placeholder: lab opens new research positions",
      date: "2024-12-01",
      category: "Announcement",
      summary: "",
    },
  ],
  posts: [
    [
      "why-transparency-matters",
      "Placeholder post: why transparency matters in AI",
      "Explainable AI",
      "2024-12-15",
    ],
    [
      "future-of-language-models",
      "Placeholder post: the future of language models",
      "NLP",
      "2024-12-10",
    ],
    [
      "vision-systems-in-healthcare",
      "Placeholder post: vision systems in healthcare",
      "Computer Vision",
      "2024-12-05",
    ],
    [
      "designing-ai-people-can-read",
      "Placeholder post: designing AI people can read",
      "Human-AI Interaction",
      "2024-11-28",
    ],
    [
      "generative-models-and-trust",
      "Placeholder post: generative models and trust",
      "Generative AI",
      "2024-11-20",
    ],
    [
      "agents-that-show-their-steps",
      "Placeholder post: agents that show their steps",
      "Agentic AI",
      "2024-11-12",
    ],
  ].map(([slug, title, category, date]) => ({
    slug,
    title,
    category,
    date,
    author: "Your Lab Name",
    coverUrl: "",
    published: true,
    excerpt:
      "A one- or two-sentence summary that appears on the card. Replace with your own.",
    content: para(3),
  })),
  events: [
    {
      title: "Placeholder: open research seminar",
      date: "2026-12-10",
      location: "Online",
      type: "Seminar",
      summary: "One or two sentences about the event and who should attend.",
      link: "",
    },
    {
      title: "Placeholder: workshop on explainable AI",
      date: "2026-09-18",
      location: "City, Country",
      type: "Workshop",
      summary: "One or two sentences about the event.",
      link: "",
    },
    {
      title: "Placeholder: conference presentation",
      date: "2026-05-21",
      location: "City, Country",
      type: "Conference",
      summary: "One or two sentences about the event.",
      link: "",
    },
  ],
  projects: [
    {
      title:
        "Placeholder project one: a framework for joint segmentation and classification",
      summary:
        "A two-sentence description of what this project does and why it matters.",
      field: "Computer Vision",
      status: "active",
      year: 2026,
    },
    {
      title:
        "Placeholder project two: a comprehensive review of vision transformers",
      summary:
        "A short description of the goal, the data used, and the main result so far. This one is longer on purpose so you can see how long text wraps inside a card and gets cut off after a few lines.",
      field: "Computer Vision",
      status: "active",
      year: 2026,
    },
    {
      title: "Placeholder project three: a systematic review paper",
      summary:
        "Describe the problem, the approach, and who benefits from the outcome.",
      field: "Deep Learning, Agentic AI",
      status: "completed",
      year: 2025,
    },
    {
      title:
        "Placeholder project four: language models for a low-resource language",
      summary: "Describe the data, the model, and how you evaluate it.",
      field: "NLP",
      status: "active",
      year: 2025,
    },
    {
      title: "Placeholder project five: benchmark for text classification",
      summary: "Describe the benchmark and who can use it.",
      field: "NLP",
      status: "completed",
      year: 2024,
    },
    {
      title: "Placeholder project six: explainable models for clinical data",
      summary: "Describe the clinical question and the explanation method.",
      field: "Healthcare AI",
      status: "active",
      year: 2026,
    },
  ],
  publications: [
    {
      title:
        "Placeholder paper title on predictive analytics for healthcare data",
      authors:
        "A. Author, B. Author, C. Author, D. Author, E. Author, F. Author, G. Author",
      venue: "arXiv",
      year: 2026,
      type: "Preprint",
      url: "#",
    },
    {
      title:
        "Placeholder paper title on a retrieval-augmented system for monitoring",
      authors:
        "B. Author, D. Author, H. Author, I. Author, J. Author, K. Author",
      venue: "arXiv preprint",
      year: 2025,
      type: "Preprint",
      url: "#",
    },
    {
      title: "Placeholder paper title on explainable text classification",
      authors: "A. Author, E. Author, L. Author",
      venue: "Journal name",
      year: 2025,
      type: "Journal",
      url: "#",
    },
    {
      title:
        "Placeholder paper title on object detection under distribution shift",
      authors: "C. Author, M. Author",
      venue: "Conference name",
      year: 2025,
      type: "Conference",
      url: "#",
    },
    {
      title:
        "Placeholder paper title on a benchmark for low-resource languages",
      authors: "B. Author, N. Author, O. Author",
      venue: "Conference name",
      year: 2025,
      type: "Conference",
      url: "#",
    },
    {
      title: "Placeholder paper title on attention-based explanations",
      authors: "A. Author, P. Author",
      venue: "Conference name",
      year: 2024,
      type: "Conference",
      url: "#",
    },
    {
      title: "Placeholder paper title on medical image segmentation",
      authors: "D. Author, Q. Author, R. Author",
      venue: "Journal name",
      year: 2022,
      type: "Journal",
      url: "#",
    },
    {
      title: "Placeholder paper title on an early baseline study",
      authors: "S. Author",
      venue: "arXiv",
      year: 2020,
      type: "Preprint",
      url: "#",
    },
  ],
  datasets: [
    {
      title: "Placeholder dataset one",
      kind: "Dataset",
      url: "#",
      description:
        "Describe what the dataset contains, how many items, the languages or modalities, and what tasks it supports.",
    },
    {
      title: "Placeholder dataset two",
      kind: "Dataset",
      url: "#",
      description:
        "Describe the source of the data, how it was annotated, and how often it is updated.",
    },
    {
      title: "Placeholder dataset three",
      kind: "Dataset",
      url: "#",
      description: "Describe the size, the labels, and the license.",
    },
    {
      title: "Placeholder tool one",
      kind: "Tool",
      url: "#",
      description:
        "Describe what the tool does, who it is for, and how to install or use it.",
    },
    {
      title: "Placeholder tool two",
      kind: "Tool",
      url: "#",
      description:
        "Describe the problem the tool solves and the main features.",
    },
    {
      title: "Placeholder tool three",
      kind: "Tool",
      url: "#",
      description:
        "Describe the inputs, the outputs, and where the code lives.",
    },
  ],
  products: [
    {
      title: "Placeholder product one",
      status: "Available",
      url: "#",
      summary: "Describe what the product does and who uses it.",
    },
    {
      title: "Placeholder product two",
      status: "In development",
      url: "#",
      summary: "Describe the problem it solves and the current stage.",
    },
    {
      title: "Placeholder product three",
      status: "In development",
      url: "#",
      summary: "Describe the idea and what you are looking for from partners.",
    },
  ],
  members: [
    {
      name: "Placeholder Founder",
      group: "Founder",
      role: "Founder",
      email: "founder@example.com",
      order: 0,
    },
    {
      name: "Placeholder Co-Founder",
      group: "Co-Founder",
      role: "Co-Founder",
      email: "cofounder@example.com",
      order: 0,
    },
    {
      name: "Placeholder Coordinator",
      group: "Coordinator",
      role: "Coordinator",
      email: "coordinator@example.com",
      order: 0,
    },
    {
      name: "Prof. Dr. Placeholder Advisor",
      group: "Advisor",
      role: "Advisor",
      email: "advisor@example.com",
      order: 0,
    },
    ...people(
      "Research Associate",
      "Placeholder Associate",
      2,
      "Research Associate",
    ),
    ...people("Lead Researcher", "Placeholder Lead", 2, "Lead Researcher"),
    ...people("Researcher", "Placeholder Researcher", 4, "Researcher"),
    ...people(
      "Research Assistant",
      "Placeholder Assistant",
      3,
      "Research Assistant",
    ),
    ...people("Research Intern", "Placeholder Intern", 4, "Research Intern"),
    ...people(
      "Student Researcher",
      "Placeholder Student",
      4,
      "Student Researcher",
    ),
    ...people(
      "Our Collaborators",
      "Placeholder Collaborator",
      3,
      "Senior Engineer, Company Name",
      false,
    ),
    ...people(
      "Lab Alumni",
      "Placeholder Alumnus",
      4,
      "University or Company Name",
      false,
    ),
  ],
  positions: [
    {
      title: "PhD applicants",
      type: "PhD",
      location: "Remote or on-site",
      summary:
        "Describe the funding, the research topics, and what you expect from applicants.",
      applyUrl: "",
      active: true,
    },
    {
      title: "Research assistants",
      type: "Part-time",
      location: "Remote",
      summary:
        "Describe the tasks, the weekly time commitment, and the skills needed.",
      applyUrl: "",
      active: true,
    },
    {
      title: "Research interns",
      type: "Internship",
      location: "Remote",
      summary:
        "Describe the duration, the projects interns join, and how to apply.",
      applyUrl: "",
      active: true,
    },
  ],
  pages: [
    {
      slug: "privacy",
      title: "Privacy Policy",
      body: "## Placeholder\n\nThis is placeholder text. Replace it with your real privacy policy.\n\n## What we collect\n\nDescribe the data the site collects, for example messages sent through the contact form and email addresses given for the newsletter.",
    },
    {
      slug: "terms",
      title: "Terms of Use",
      body: "## Placeholder\n\nThis is placeholder text. Replace it with your real terms of use.",
    },
    {
      slug: "legal",
      title: "Legal Notice",
      body: "## Placeholder\n\nThis is placeholder text. Replace it with your legal notice, registration details and contact information.",
    },
  ],
};
