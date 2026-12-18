export type CourseIconKey =
  | "trending-up"
  | "code"
  | "megaphone"
  | "cog"
  | "search"
  | "users";

export interface CourseItem {
  id: string;
  title: string;
  summary: string;
  icon: CourseIconKey;
}

export const COURSE_ITEMS: CourseItem[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    summary:
      "End-to-end campaign strategy, brand positioning, and practical growth execution for businesses.",
    icon: "trending-up",
  },
  {
    id: "web-development",
    title: "Web Development",
    summary:
      "Fast, responsive modern websites engineered around clean UI, performance, and enquiries.",
    icon: "code",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    summary:
      "Meta and Google ad systems structured around measurable leads, tracking, and payback.",
    icon: "megaphone",
  },
  {
    id: "marketing-automation",
    title: "Marketing Automation",
    summary:
      "CRM workflows, WhatsApp routing, and automated follow-ups that turn enquiries into clients.",
    icon: "cog",
  },
  {
    id: "seo-content-strategy",
    title: "SEO & Content Strategy",
    summary:
      "Local search rankings, on-page architecture, and content frameworks built for organic reach.",
    icon: "search",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    summary:
      "Short-form reels, monthly calendars, and consistent brand storytelling across platforms.",
    icon: "users",
  },
];

export interface CertificateItem {
  id: string;
  studentName: string;
  programTitle: string;
  duration: string;
  skillsSummary: string;
  image?: string;
  isPlaceholder: boolean;
}

export const CERTIFICATE_ITEMS: CertificateItem[] = [
  {
    id: "nikhil-kumar",
    studentName: "Nikhil Kumar",
    programTitle: "45 Days Digital Marketing Training",
    duration: "45 Days Training",
    skillsSummary:
      "Training in Social Media Marketing, SEO, Meta & Google Ads, Content Strategy and Lead Generation.",
    image: "/certificates/nikhil-kumar.jpg",
    isPlaceholder: false,
  },
  {
    id: "aarav-sharma",
    studentName: "Aarav Sharma",
    programTitle: "Web Development & UI Training",
    duration: "45 Days Training",
    skillsSummary:
      "Responsive web engineering, landing page architecture, speed optimization, and deployment.",
    isPlaceholder: true,
  },
  {
    id: "priya-verma",
    studentName: "Priya Verma",
    programTitle: "Performance Marketing Intensive",
    duration: "45 Days Training",
    skillsSummary:
      "Meta & Google Ads campaign structuring, pixel tracking, funnel testing, and ROAS optimization.",
    isPlaceholder: true,
  },
  {
    id: "rohan-mehta",
    studentName: "Rohan Mehta",
    programTitle: "SEO & Content Strategy Program",
    duration: "45 Days Training",
    skillsSummary:
      "Technical audits, keyword research, local SEO, and high-intent search content systems.",
    isPlaceholder: true,
  },
  {
    id: "ananya-joshi",
    studentName: "Ananya Joshi",
    programTitle: "Marketing Automation & Social Media",
    duration: "45 Days Training",
    skillsSummary:
      "CRM lead capture, WhatsApp automation, content calendars, and multi-channel brand growth.",
    isPlaceholder: true,
  },
];
