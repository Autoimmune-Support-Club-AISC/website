import { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import ArticleDetailClient from "./ArticleDetailClient";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.summary,
    authors: [
      {
        name: article.author.name,
        url: article.author.linkedin,
      },
    ],
    keywords: [
      "Autoimmune Support Club (AUSO) (formerly AISC)",
      "Autoimmune Support Club",
      "AUSO",
      "autoimmune disease",
      "friendly fire",
      "self-tolerance",
      "innate immunity",
      "adaptive immunity",
      "chronic fatigue",
      "brain fog",
      "biologics",
      "autoimmune awareness",
      article.author.name,
    ],
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | Autoimmune Support Club (AUSO) (formerly AISC)`,
      description: article.summary,
      url: `https://aisc.care/articles/${article.slug}`,
      type: "article",
      authors: [article.author.name],
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | Autoimmune Support Club (AUSO) (formerly AISC)`,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    url: `https://aisc.care/articles/${article.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://aisc.care/articles/${article.slug}`,
    },
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
      ...(article.author.linkedin ? { sameAs: [article.author.linkedin] } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: "Autoimmune Support Club (AUSO) (formerly AISC)",
      alternateName: ["AUSO", "AISC", "Autoimmune Support Club"],
      url: "https://aisc.care",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailClient article={article} />
    </>
  );
}
