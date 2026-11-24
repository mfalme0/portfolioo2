import { resume } from "@/content/resume";

const phoneNumber = resume.identity.phone.replace(/[^+\d]/g, "");

export const siteConfig = {
  name: resume.identity.name,
  shortName: "Joseph Gitau",
  brand: resume.identity.wordmark,
  role: resume.identity.title,
  positioning: resume.identity.intro,
  url: "https://gitau.vercel.app",
  email: resume.identity.email,
  phone: resume.identity.phone,
  phoneRaw: phoneNumber,
  whatsapp: phoneNumber.replace("+", ""),
  location: resume.identity.location,
  timezone: "EAT (GMT+3)",
  resume: resume.identity.pdfPath,
  formspreeEndpoint: "https://formspree.io/f/xvgonqog",
  gaMeasurementId: "G-KC8Z48VS2N",
  socials: {
    github: "https://github.com/mfalme0",
    linkedin: "https://linkedin.com/in/joseph-g-471678208",
    instagram: "https://instagram.com/mfalme.01/",
    x: "https://x.com/joemfalme001",
    lab: "https://mfalme.runs-on.dev",
  },
  areas: [
    "Nairobi",
    "Kiambu",
    "Kiambu County",
    "Kikuyu",
    "Limuru",
    "Ruaka",
    "Westlands",
    "Karen",
    "Kilimani",
    "Ruiru",
    "Thika",
  ],
  metrics: {
    uptime: "99.9%",
    cloudSavings: "20%",
    deploymentErrors: "45%",
    automationHours: "15+",
    internetDowntime: "50%",
    ispSupport: "90%",
    printerIssues: "40%",
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body?: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}