import type { Metadata } from "next";
import ServicesContent from "../../components/pages/ServicesContent";

export const metadata: Metadata = {
  title: "Practice: sites, automation, and AI",
  description:
    "Websites, process automation and AI: three layers, each with a fixed scope.",
  keywords: [
    "Next.js development",
    "AI workflow automation",
    "WhatsApp Business automation",
    "HubSpot integration",
    "Zoho CRM integration",
    "Arabic RTL website",
    "RAG system",
    "AI agent",
    "AI readiness audit",
  ],
  openGraph: {
    title: "Practice — ECITech",
    description:
      "Three layers, from website to AI.",
    url: "https://ecitech.online/services",
    images: [
      {
        url: "/img/og/default.png",
        width: 1200,
        height: 630,
        alt: "ECITech practice — service ladder",
      },
    ],
  },
  twitter: {
    title: "Practice — ECITech",
    description: "Websites, automation and AI. Fixed scope at each layer.",
    images: ["/img/og/default.png"],
  },
};

export default function ServicesPage() {
  return <ServicesContent locale="en" />;
}
