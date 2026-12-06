import { Metadata } from "next";
import ArticlesClient from "./ArticlesClient";
import { getAllArticles } from "@/data/articles";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Read thoughtful articles on autoimmune science, invisible symptoms, self-tolerance, and lived experiences written by volunteers and contributors at Autoimmune Support Club (AUSO) (formerly AISC).",
  keywords: [
    "Autoimmune Support Club (AUSO) (formerly AISC)",
    "Autoimmune Support Club",
    "AUSO",
    "autoimmune disease articles",
    "autoimmune awareness",
    "invisible illness stories",
    "chronic fatigue",
    "brain fog",
  ],
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Articles | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Thoughtful articles on autoimmune science and lived experiences written by our community and volunteers at Autoimmune Support Club (AUSO) (formerly AISC).",
    url: "/articles",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Thoughtful articles on autoimmune science and lived experiences from Autoimmune Support Club (AUSO) (formerly AISC).",
  },
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Articles | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Articles on autoimmune science, invisible symptoms, and community care.",
    url: "/articles",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `/articles/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticlesClient initialArticles={articles} />
    </>
  );
}
