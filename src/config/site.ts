// Menu structure and footer link groups. These are layout, not content.
// Lab name, logo, contact details, social links and all page content come from the database (edit them in /admin).
export type NavLink = { label: string; href: string; description?: string; icon?: string };
export type NavItem = { label: string; href?: string; children?: NavLink[] };

export const siteConfig = {
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Explore",
      children: [
        { label: "News", href: "/news", icon: "news", description: "Latest updates and achievements" },
        { label: "Events", href: "/events", icon: "calendar", description: "Seminars, workshops, and talks" },
        { label: "Blog", href: "/blog", icon: "book", description: "Insights and ideas from the lab" },
      ],
    },
    {
      label: "Research",
      children: [
        { label: "Projects", href: "/projects", icon: "rocket", description: "Active research initiatives" },
        { label: "Products", href: "/products", icon: "box", description: "Tools and solutions we build" },
        { label: "Publications", href: "/publications", icon: "file", description: "Papers and research outputs" },
        { label: "Datasets & Tools", href: "/datasets", icon: "globe", description: "Open-source datasets and tools" },
      ],
    },
    {
      label: "Team",
      children: [{ label: "Research Team", href: "/team", icon: "user", description: "Researchers driving innovation" }],
    },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  openPositions: { label: "Open Positions", href: "/open-positions" },
  footer: {
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Research Areas", href: "/#research" },
      { label: "Products", href: "/products" },
    ] as NavLink[],
    resources: [
      { label: "Projects", href: "/projects" },
      { label: "Publications", href: "/publications" },
      { label: "Datasets & Tools", href: "/datasets" },
      { label: "News", href: "/news" },
      { label: "Blog", href: "/blog" },
    ] as NavLink[],
    connect: [
      { label: "Team", href: "/team" },
      { label: "Open Positions", href: "/open-positions" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ] as NavLink[],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Legal", href: "/legal" },
    ] as NavLink[],
  },
};
