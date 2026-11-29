import { Metadata } from "next";
import NetworkClient from "./NetworkClient";
import { networkCategories } from "@/data/network";

export const metadata: Metadata = {
  title: "Our Network",
  description:
    "Explore the student communities, youth organizations, research groups, hospitals, and health nonprofits partnering with Autoimmune Support Club (AUSO) (formerly AISC).",
  keywords: [
    "Autoimmune Support Club (AUSO) (formerly AISC)",
    "Autoimmune Support Club",
    "AUSO",
    "Autoimmune Support Club partners",
    "AISC network",
    "student wellbeing collaboration",
    "chronic illness partner organizations",
    "Stusil",
    "youth mental health and chronic illness",
  ],
  alternates: {
    canonical: "/network",
  },
  openGraph: {
    title: "Our Network | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Student communities, research initiatives, nonprofits, and health organizations collaborating with Autoimmune Support Club (AUSO) (formerly AISC).",
    url: "https://aisc.care/network",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Network | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Explore the organizations and communities partnering with Autoimmune Support Club (AUSO) (formerly AISC).",
  },
};

export default function NetworkPage() {
  const organizations = networkCategories.flatMap((cat) =>
    cat.organizations.map((org) => ({
      "@type": "Organization",
      name: org.name,
      description: org.description,
      url: org.links.find((l) => l.type === "website")?.href,
      sameAs: org.links.map((l) => l.href),
    }))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Our Network | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Partner organizations and communities collaborating with Autoimmune Support Club (AUSO) (formerly AISC).",
    url: "https://aisc.care/network",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: organizations.map((org, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: org,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NetworkClient />
    </>
  );
}
