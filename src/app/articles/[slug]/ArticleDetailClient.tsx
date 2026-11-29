"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";
import { Article } from "@/data/articles";

export default function ArticleDetailClient({ article }: { article: Article }) {
  return (
    <PageTransition>
      {/* Header */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <OrganicShape
          variant="heart"
          color="var(--color-blush)"
          size={360}
          className="top-[10%] right-[-8%] opacity-30"
          delay={0.2}
        />
        <OrganicShape
          variant="concave"
          color="var(--color-taupe)"
          size={220}
          className="bottom-[5%] left-[-5%] opacity-25"
          delay={0.5}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link
              href="/articles"
              className="cursor-hover inline-flex items-center gap-2 text-foreground-light/60 hover:text-blush text-xs tracking-widest uppercase transition-colors duration-300"
            >
              <span>&larr;</span>
              <span>Back to Articles</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-wrap items-center gap-4 mb-5"
          >
            <span className="text-blush text-xs tracking-widest uppercase font-medium">
              {article.category}
            </span>
            <span className="text-foreground-light/30">&bull;</span>
            <span className="text-foreground-light/55 text-xs tracking-wider">
              {article.readTime}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight mb-6"
          >
            {article.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-foreground-light/70 text-lg md:text-xl leading-relaxed mb-8"
          >
            {article.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-xs tracking-widest uppercase text-blush font-semibold"
          >
            {article.author.byline}
          </motion.p>
        </div>
      </section>

      <OrganicDivider
        variant="wave"
        color="var(--color-taupe)"
        colorAlt="var(--color-blush)"
      />

      {/* Article Body */}
      <article className="relative py-16 md:py-24 px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          {article.sections.map((section, idx) => (
            <motion.section
              key={section.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx === 0 ? 0.1 : 0 }}
              className="space-y-4"
            >
              <h2 className="font-serif text-2xl md:text-3xl text-foreground leading-snug">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-foreground-light/85 text-base md:text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {section.subsections && section.subsections.length > 0 && (
                <div className="space-y-4 pl-5 border-l-2 border-blush/30 my-6">
                  {section.subsections.map((sub) => (
                    <div key={sub.label}>
                      <p className="text-foreground-light/85 text-base md:text-lg leading-relaxed">
                        <strong className="font-serif text-foreground font-semibold">
                          {sub.label}:
                        </strong>{" "}
                        {sub.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {section.closingParagraph && (
                <p className="text-foreground-light/85 text-base md:text-lg leading-relaxed">
                  {section.closingParagraph}
                </p>
              )}
            </motion.section>
          ))}
        </div>
      </article>

      <OrganicDivider
        variant="heartWave"
        color="var(--color-blush)"
        colorAlt="var(--color-taupe)"
        flip
      />

      {/* Author Credits & Appreciation */}
      <section className="relative py-16 md:py-24 px-6 overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card-organic p-10 md:p-14"
          >
            <p className="text-blush text-xs tracking-widest uppercase mb-6 text-center sm:text-left">
              Author Credit &amp; Appreciation
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              {article.author.image && (
                <div className="relative w-24 h-24 rounded-full overflow-hidden bg-foreground-light/10 shrink-0 border border-blush/25">
                  <Image
                    src={article.author.image}
                    alt={article.author.name}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
              )}

              <div className="flex-1">
                <h3 className="font-serif text-2xl text-foreground mb-1">
                  {article.author.name}
                </h3>
                <p className="text-blush text-sm font-medium mb-4">
                  {article.author.role} &middot; AUSO (formerly AISC)
                </p>
                <p className="text-foreground-light/75 text-sm md:text-base leading-relaxed mb-6">
                  {article.author.appreciation}
                </p>

                {article.author.linkedin && (
                  <a
                    href={article.author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-hover inline-flex items-center gap-2 text-foreground-light/75 hover:text-blush text-sm font-medium transition-colors duration-300"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    <span>Connect with Sruthinaya Baskaran on LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/articles"
              className="cursor-hover text-blush hover:text-blush-dark text-xs tracking-widest uppercase font-semibold transition-colors duration-300"
            >
              &larr; Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
