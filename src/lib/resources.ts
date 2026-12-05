import {
  BLOG_CATEGORIES,
  COLORS,
  ICONS,
  LEGAL_SLUGS,
  NEWS_CATEGORIES,
  PUB_TYPES,
  SOCIAL_KEYS,
  TEAM_GROUPS,
} from "./constants";

export type FieldType =
  | "text"
  | "textarea"
  | "url"
  | "date"
  | "number"
  | "boolean"
  | "select"
  | "tags"
  | "list";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: readonly string[]; // select
  fields?: Field[]; // list items (one level deep)
  itemLabel?: string; // list: "Add <itemLabel>"
  maxItems?: number;
  help?: string;
  placeholder?: string;
  unique?: boolean;
  lowercase?: boolean;
  min?: number;
  max?: number;
  rows?: number;
  default?: unknown;
};

export type ResourceDef = {
  key: string;
  label: string;
  singular: string;
  group: "Content" | "People" | "Site" | "Inbox";
  description: string;
  singleton?: boolean;
  readOnly?: boolean; // list + delete only
  fields: Field[];
  columns: string[];
  sort: Record<string, 1 | -1>;
};

const t = (name: string, label: string, extra: Partial<Field> = {}): Field => ({
  name,
  label,
  type: "text",
  ...extra,
});
const ta = (
  name: string,
  label: string,
  extra: Partial<Field> = {},
): Field => ({ name, label, type: "textarea", rows: 4, ...extra });
const url = (
  name: string,
  label: string,
  extra: Partial<Field> = {},
): Field => ({ name, label, type: "url", ...extra });
const date = (
  name = "date",
  label = "Date",
  extra: Partial<Field> = {},
): Field => ({ name, label, type: "date", required: true, ...extra });
const num = (
  name: string,
  label: string,
  extra: Partial<Field> = {},
): Field => ({ name, label, type: "number", ...extra });
const sel = (
  name: string,
  label: string,
  options: readonly string[],
  extra: Partial<Field> = {},
): Field => ({
  name,
  label,
  type: "select",
  options,
  required: true,
  ...extra,
});

const cardFields: Field[] = [
  t("title", "Title", { required: true, max: 80 }),
  ta("text", "Text", { required: true, rows: 3, max: 600 }),
  sel("icon", "Icon", ICONS),
  sel("color", "Color", COLORS),
];

export const resources: Record<string, ResourceDef> = {
  news: {
    key: "news",
    label: "News",
    singular: "news item",
    group: "Content",
    description: "Updates shown on the home page and the News page.",
    fields: [
      t("title", "Title", { required: true }),
      date(),
      sel("category", "Category", NEWS_CATEGORIES),
      ta("summary", "Short description (optional)", { rows: 2 }),
    ],
    columns: ["title", "date", "category"],
    sort: { date: -1 },
  },
  posts: {
    key: "posts",
    label: "Blog posts",
    singular: "blog post",
    group: "Content",
    description:
      "Articles on the Blog page. Separate paragraphs with a blank line.",
    fields: [
      t("title", "Title", { required: true }),
      t("slug", "URL name", {
        required: true,
        unique: true,
        lowercase: true,
        help: "Lowercase letters, numbers and hyphens, e.g. my-first-post.",
        placeholder: "my-first-post",
      }),
      ta("excerpt", "Summary shown on the card", {
        required: true,
        rows: 3,
        max: 400,
      }),
      sel("category", "Category", BLOG_CATEGORIES),
      t("author", "Author", { required: true }),
      date(),
      url("coverUrl", "Cover image link (optional)", {
        placeholder: "https://...",
      }),
      ta("content", "Article text", {
        required: true,
        rows: 14,
        help: "Blank line = new paragraph. Start a line with ## for a heading.",
      }),
      { name: "published", label: "Published", type: "boolean", default: true },
    ],
    columns: ["title", "category", "date", "published"],
    sort: { date: -1 },
  },
  events: {
    key: "events",
    label: "Events",
    singular: "event",
    group: "Content",
    description: "Seminars, workshops and conferences.",
    fields: [
      t("title", "Title", { required: true }),
      date(),
      t("location", "Location", { required: true }),
      t("type", "Type", { required: true, placeholder: "Seminar" }),
      ta("summary", "Description", { rows: 3 }),
      url("link", "More info link (optional)"),
    ],
    columns: ["title", "date", "type"],
    sort: { date: -1 },
  },
  projects: {
    key: "projects",
    label: "Projects",
    singular: "project",
    group: "Content",
    description: "Research projects.",
    fields: [
      t("title", "Title", { required: true }),
      ta("summary", "Description", { required: true, rows: 5 }),
      t("field", "Field", {
        required: true,
        help: "Used for the filter buttons, e.g. Computer Vision.",
      }),
      sel("status", "Status", ["active", "completed"]),
      num("year", "Year", { required: true, min: 1990, max: 2100 }),
    ],
    columns: ["title", "field", "status", "year"],
    sort: { year: -1 },
  },
  publications: {
    key: "publications",
    label: "Publications",
    singular: "publication",
    group: "Content",
    description: "Papers and research outputs.",
    fields: [
      t("title", "Title", { required: true }),
      t("authors", "Authors", { required: true, help: "Comma separated." }),
      t("venue", "Journal, conference or archive", { required: true }),
      num("year", "Year", { required: true, min: 1990, max: 2100 }),
      sel("type", "Type", PUB_TYPES),
      url("url", "Paper link"),
    ],
    columns: ["title", "type", "year"],
    sort: { year: -1 },
  },
  datasets: {
    key: "datasets",
    label: "Datasets & tools",
    singular: "dataset or tool",
    group: "Content",
    description: "Open datasets and tools.",
    fields: [
      t("title", "Title", { required: true }),
      ta("description", "Description", { required: true, rows: 4 }),
      sel("kind", "Kind", ["Dataset", "Tool"]),
      url("url", "Link"),
    ],
    columns: ["title", "kind"],
    sort: { kind: 1, title: 1 },
  },
  products: {
    key: "products",
    label: "Products",
    singular: "product",
    group: "Content",
    description: "Tools and solutions the lab builds.",
    fields: [
      t("title", "Name", { required: true }),
      ta("summary", "Description", { required: true, rows: 4 }),
      sel("status", "Status", ["Available", "In development"]),
      url("url", "Link"),
    ],
    columns: ["title", "status"],
    sort: { createdAt: -1 },
  },
  members: {
    key: "members",
    label: "Team members",
    singular: "team member",
    group: "People",
    description: "People shown on the Research Team page.",
    fields: [
      t("name", "Name", { required: true }),
      sel("group", "Group", TEAM_GROUPS, {
        help: "The role heading they appear under.",
      }),
      t("role", "Line under the name", {
        required: true,
        help: "A title, or an organization for collaborators and alumni.",
      }),
      t("email", "Email (optional)", { lowercase: true }),
      url("github", "GitHub link (optional)"),
      url("photoUrl", "Photo link (optional)", {
        help: "Without a photo, initials are shown.",
      }),
      num("order", "Order in group", {
        default: 0,
        help: "Smaller numbers come first.",
      }),
    ],
    columns: ["name", "group", "role"],
    sort: { order: 1, name: 1 },
  },
  positions: {
    key: "positions",
    label: "Open positions",
    singular: "position",
    group: "People",
    description: "Roles shown on the Open Positions page.",
    fields: [
      t("title", "Title", { required: true }),
      t("type", "Type", { required: true, placeholder: "PhD, Internship..." }),
      t("location", "Location", { required: true }),
      ta("summary", "Description", { required: true, rows: 5 }),
      url("applyUrl", "Apply link (optional)", {
        help: "Leave empty to use an email to the lab address.",
      }),
      {
        name: "active",
        label: "Show on the site",
        type: "boolean",
        default: true,
      },
    ],
    columns: ["title", "type", "active"],
    sort: { createdAt: -1 },
  },
  areas: {
    key: "areas",
    label: "Research areas",
    singular: "research area",
    group: "Site",
    description: "The cards shown on the home page and the About page.",
    fields: [
      t("title", "Title", { required: true }),
      t("slug", "URL name", { required: true, lowercase: true }),
      ta("summary", "Description", { required: true, rows: 4 }),
      { name: "tags", label: "Tags", type: "tags", help: "Comma separated." },
      sel("icon", "Icon", ICONS),
      sel("color", "Color", COLORS),
      num("order", "Order", { default: 0 }),
    ],
    columns: ["title", "order"],
    sort: { order: 1 },
  },
  pages: {
    key: "pages",
    label: "Legal pages",
    singular: "legal page",
    group: "Site",
    description: "Privacy, Terms and Legal pages.",
    fields: [
      sel("slug", "Page", LEGAL_SLUGS, { unique: true }),
      t("title", "Title", { required: true }),
      ta("body", "Text", {
        required: true,
        rows: 16,
        help: "Blank line = new paragraph. Start a line with ## for a heading.",
      }),
    ],
    columns: ["slug", "title"],
    sort: { slug: 1 },
  },
  site: {
    key: "site",
    label: "Site settings",
    singular: "site settings",
    group: "Site",
    singleton: true,
    description:
      "Lab name, logo, home page headline, contact details and social links.",
    fields: [
      t("name", "Lab name", { required: true }),
      url("logoUrl", "Logo link (optional)", {
        help: "A link or a /path to an image. Empty shows a placeholder mark.",
      }),
      ta("description", "Short description", {
        required: true,
        rows: 3,
        help: "Shown in the footer and in search results.",
      }),
      t("programLabel", "Green badge text", { required: true }),
      url("programHref", "Green badge link", { required: true }),
      t("heroTitle", "Home headline, first line", { required: true }),
      t("heroHighlight", "Home headline, colored part", { required: true }),
      {
        name: "heroPhrases",
        label: "Typing line phrases",
        type: "tags",
        required: true,
        help: "Comma separated. They type out one after another.",
      },
      ta("heroDescription", "Home page description", {
        required: true,
        rows: 3,
      }),
      t("email", "Contact email", { required: true, lowercase: true }),
      t("responseTime", "Response time note"),
      {
        name: "offices",
        label: "Offices",
        type: "list",
        itemLabel: "office",
        maxItems: 6,
        fields: [
          t("label", "Name", { required: true }),
          t("address", "Address", { required: true }),
        ],
      },
      {
        name: "phones",
        label: "Phone numbers",
        type: "list",
        itemLabel: "phone number",
        maxItems: 6,
        fields: [
          t("label", "Label", { required: true }),
          t("number", "Number", { required: true }),
        ],
      },
      {
        name: "socials",
        label: "Social links",
        type: "list",
        itemLabel: "social link",
        maxItems: 8,
        fields: [
          sel("key", "Network", SOCIAL_KEYS),
          url("href", "Link", { required: true }),
        ],
      },
    ],
    columns: [],
    sort: {},
  },
  about: {
    key: "about",
    label: "About page",
    singular: "about page",
    group: "Site",
    singleton: true,
    description: "Text and cards on the About page.",
    fields: [
      t("headline", "Headline", { required: true }),
      t("highlight", "Headline, colored part", { required: true }),
      ta("description", "Intro text", { required: true, rows: 3 }),
      {
        name: "cards",
        label: "Two big cards",
        type: "list",
        itemLabel: "card",
        maxItems: 4,
        fields: cardFields,
      },
      {
        name: "values",
        label: "Core values",
        type: "list",
        itemLabel: "value",
        maxItems: 8,
        fields: cardFields,
      },
      t("ctaTitle", "Bottom panel title", { required: true }),
      ta("ctaText", "Bottom panel text", { required: true, rows: 3 }),
    ],
    columns: [],
    sort: {},
  },
  messages: {
    key: "messages",
    label: "Messages",
    singular: "message",
    group: "Inbox",
    readOnly: true,
    description: "Messages sent through the Contact form.",
    fields: [
      t("name", "Name", { required: true }),
      t("email", "Email", { required: true, lowercase: true }),
      t("subject", "Subject", { required: true }),
      ta("message", "Message", { required: true, max: 3000 }),
    ],
    columns: ["name", "email", "subject", "message", "createdAt"],
    sort: { createdAt: -1 },
  },
  subscribers: {
    key: "subscribers",
    label: "Subscribers",
    singular: "subscriber",
    group: "Inbox",
    readOnly: true,
    description: "People who joined the newsletter list.",
    fields: [
      t("email", "Email", { required: true, unique: true, lowercase: true }),
    ],
    columns: ["email", "createdAt"],
    sort: { createdAt: -1 },
  },
};

export const LIST_KEYS = [
  "news",
  "posts",
  "events",
  "projects",
  "publications",
  "datasets",
  "products",
  "members",
  "positions",
  "areas",
  "pages",
] as const;
