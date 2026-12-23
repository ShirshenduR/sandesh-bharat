export const site = {
  name: "Sandesh Tech Soft (P) Ltd.",
  short: "Sandesh Tech Soft",
  url: "https://www.sandeshbharat.com",
  phone: "+91 99198 19824",
  phoneHref: "tel:+919919819824",
  email: "support@sandeshbharat.com",
  addressLines: ["Urmila Enclave, Pragati Vihar, Nagar Villa, Shahpur", "Gorakhpur, Uttar Pradesh 273014, India"],
  mapQuery: "Pragati Vihar, Shahpur, Gorakhpur, Uttar Pradesh 273014",
  socials: [
    { label: "X (Twitter)", href: "https://twitter.com/SandeshTechSoft", icon: "x" },
    { label: "Facebook", href: "https://www.facebook.com/SandeshBharat", icon: "facebook" },
    { label: "LinkedIn", href: "https://in.linkedin.com/company/sandesh-tech-soft-p-ltd", icon: "linkedin" },
  ],
} as const;

export type NavLink = { title: string; href: string; note?: string; image?: string };

const service = (title: string, slug: string): NavLink => ({ title, href: `/services/${slug}` });

export const serviceGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Development",
    links: [
      service("Software Development", "software-development"),
      service("Web Development", "web-development"),
      service("Web Application", "web-application"),
      service("Mobile Application", "mobile-application"),
      service("Educational CRM", "educational-crm"),
    ],
  },
  {
    title: ".NET",
    links: [
      service(".NET Development", "dotnet-development"),
      service(".NET Application", "dotnet-application"),
      service(".NET Web Portal", "dotnet-web-portal"),
      service("ASP.NET Development", "asp-net-development"),
      service("Windows Application", "windows-application"),
      service("C# Development", "c-sharp-development"),
      service("AJAX Development", "ajax-development"),
    ],
  },
  {
    title: "Design",
    links: [
      service("Web Design", "web-design"),
      service("Website Design", "website-design"),
      service("Website Redesign", "website-redesign"),
      service("Website Maintenance", "website-maintenance"),
      service("Logo Design", "logo-design"),
      service("Brochure Design", "brochure-design"),
    ],
  },
  {
    title: "Marketing",
    links: [
      service("Internet Marketing", "internet-marketing"),
      service("Search Engine Optimisation", "seo"),
      service("Search Engine Marketing", "sem"),
      service("Social Media Marketing", "social-media-marketing"),
      service("Content Writing", "content-writing"),
    ],
  },
];

const product = (title: string, slug: string): NavLink => ({
  title,
  href: `/products/${slug}`,
  image: `/images/products/${slug}.webp`,
});

export const productLinks: NavLink[] = [
  product("E-Library Module", "e-library"),
  product("Alumni Module", "alumni"),
  product("Online Grievance Module", "grievance"),
  product("Online Application System", "online-application"),
  product("Online Counselling System", "online-counselling"),
  product("Hospital Management System", "hospital-management"),
  product("College Management System", "college-management"),
  product("School Management System", "school-management"),
];

export const packageLinks: NavLink[] = [
  { title: "Web Development", href: "/packages/web-development", note: "Programming and design, quoted to your needs" },
  { title: "Web Design", href: "/packages/web-design", note: "Responsive design for every budget level" },
  { title: "CMS Development", href: "/packages/cms", note: "Update your own content without help" },
  { title: "SEO", href: "/packages/seo", note: "Monthly campaigns with no hidden cost" },
];

export const companyLinks: NavLink[] = [
  { title: "About us", href: "/about", note: "Our people, values and 18+ years" },
  { title: "Mission", href: "/mission", note: "Healthy IT platforms that exceed expectations" },
  { title: "Quality policy", href: "/quality-policy", note: "The first time, every time" },
];
