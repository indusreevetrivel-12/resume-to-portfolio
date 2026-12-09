export const portfolioProfile = {
  name: "Indusree V",
  title: "Information Technology Student",
  location: "KPRIET",
  email: "25it061@kpriet.ac.in",
  introduction:
    "I’m an Information Technology student drawn to Generative AI, emerging technologies, and thoughtful digital experiences. I enjoy learning by building, researching, and collaborating with people who care about solving real problems.",
  summary:
    "Currently pursuing a B.Tech in Information Technology at KPR Institute of Technology, with a 9.03 CGPA. I’ve completed Java Full Stack training, earned cybersecurity and MATLAB certifications, and contributed to a campus innovation project demonstrated to industry experts. My work also includes co-authoring research accepted by an IEEE conference, IEEE design activities, and student-event volunteering.",
  education: {
    degree: "B.Tech — Information Technology",
    institution: "KPR Institute of Technology (KPRIET)",
    years: "2025–2029",
    cgpa: "9.03",
  },
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/indusree-vetrivel-31a869380/",
    },
    { label: "GitHub", href: "https://github.com/indusreevetrivel-12" },
  ],
} as const;

export const portfolioSkills = [
  { label: "Programming", items: ["Java"] },
  { label: "Technical", items: ["MATLAB"] },
  { label: "Development", items: ["Java Full Stack"] },
  { label: "Languages", items: ["English", "Tamil"] },
] as const;

export const portfolioProjects = [
  {
    category: "Innovation",
    title: "Campus Innovation Project",
    description:
      "Contributed to a campus innovation project selected for a demonstration to industry experts.",
    detail:
      "A collaborative project developed through the campus innovation program. The team’s work was selected and presented to industry experts.",
    tags: ["Teamwork", "Innovation"],
  },
  {
    category: "Research",
    title: "IEEE Conference Research",
    description:
      "Co-authored a research paper accepted by an IEEE conference.",
    detail:
      "Research collaboration culminating in a paper accepted by an IEEE conference. The resume does not specify the paper title or conference, so those details are intentionally left out.",
    tags: ["Research", "IEEE", "Co-author"],
  },
  {
    category: "Development",
    title: "Frontend Development Internship",
    description:
      "Completed a four-week virtual internship and received a certificate and Letter of Recommendation.",
    detail:
      "A four-week virtual internship focused on frontend development, completed with a certificate of completion and a Letter of Recommendation.",
    tags: ["Frontend", "Internship"],
  },
] as const;

export const portfolioProjectFilters = [
  "All",
  "Innovation",
  "Research",
  "Development",
] as const;

export type PortfolioProjectFilter = (typeof portfolioProjectFilters)[number];
export type PortfolioProject = (typeof portfolioProjects)[number];

export function filterPortfolioProjects(
  filter: PortfolioProjectFilter,
): PortfolioProject[] {
  if (filter === "All") return [...portfolioProjects];
  return portfolioProjects.filter((project) => project.category === filter);
}

export const portfolioHighlights = [
  { value: "9.03", label: "CGPA" },
  { value: "Top 2%", label: "NPTEL Graphic Design" },
  { value: "IEEE", label: "Research accepted" },
  { value: "1st Prize", label: "Webvision" },
] as const;

export const portfolioCertifications = [
  {
    title: "Java Full Stack Development",
    issuer: "Course completion",
    category: "Development",
  },
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    category: "Technical",
  },
  {
    title: "NSE Fortinet Cybersecurity",
    issuer: "Certification",
    category: "Security",
  },
  {
    title: "Introduction to Graphic Design",
    issuer: "NPTEL · 88% · Elite Silver · Top 2% · Topper Award",
    category: "Design",
  },
] as const;

export const portfolioActivities = [
  {
    title: "Designer",
    organization: "IEEE Computer Society",
    description: "Contributes to design activities.",
  },
  {
    title: "Volunteer",
    organization: "HackITon 2026",
    description: "Active contributor and student-event volunteer.",
  },
] as const;

export const portfolioEvents = [
  {
    title: "Webvision",
    detail: "Won first prize in the Webvision competition.",
  },
  {
    title: "E-Summit",
    detail: "Participated in the national-level event conducted by PSGCAS.",
  },
  {
    title: "Spark",
    detail: "Participated in the competition conducted by IIE.",
  },
] as const;