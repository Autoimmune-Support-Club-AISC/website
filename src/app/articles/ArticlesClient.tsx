"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";
import MaskedTextReveal from "@/components/MaskedTextReveal";
import { articles as staticArticles, type Article } from "@/data/articles";

export default function ArticlesClient({ initialArticles }: { initialArticles?: Article[] }) {
  const articles = initialArticles && initialArticles.length > 0 ? initialArticles : staticArticles;
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[42vh] flex items-center justify-center overflow-hidden pt-28 pb-12">
        <OrganicShape
          variant="heart"
          color="var(--color-blush)"
          size={280}
          className="top-[10%] right-[-5%]"
          delay={0.3}
        />
        <OrganicShape
          variant="concave"
          color="var(--color-taupe)"
          size={180}
          className="bottom-[15%] left-[5%]"
          delay={0.6}
        />
        <OrganicShape
          variant="puzzle"
          color="var(--color-blush)"
          size={90}
          className="top-[45%] left-[18%] opacity-20"
          delay={1}
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-blush text-xs tracking-widest uppercase mb-4"
          >
            Articles
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight mb-5"
          >
            Stories, science,
            <br />
            and shared understanding.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-foreground-light/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Thoughtful articles written by our community and volunteers to make
            autoimmune science and lived experiences easier to understand.
          </motion.p>
        </div>
      </section>

      <OrganicDivider
        variant="heartWave"
        color="var(--color-blush)"
        colorAlt="var(--color-taupe)"
      />

      {/* Articles Listing */}
      <section className="relative py-24 md:py-36 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <MaskedTextReveal
              variant="heart"
              shapeColor="var(--color-taupe)"
              shapeColorAlt="var(--color-blush)"
            >
              <p className="text-blush text-xs tracking-widest uppercase mb-3">
                Featured Reading
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Latest Articles
              </h2>
              <p className="text-foreground-light/60 text-base md:text-lg leading-relaxed">
                Explore accessible guides on autoimmune conditions, resilience,
                and community care.
              </p>
            </MaskedTextReveal>
          </div>

          <div
            className={
              articles.length === 1
                ? "max-w-2xl mx-auto"
                : "grid grid-cols-1 md:grid-cols-2 gap-10"
            }
          >
            {articles.map((article, idx) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.4 } }}
                className="relative p-10 md:p-12 group cursor-hover"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blush/10 to-taupe/10 border border-blush/20 backdrop-blur-md -z-10 animate-blob group-hover:bg-blush/15 group-hover:shadow-[0_20px_60px_rgba(215,154,125,0.15)] transition-all duration-500" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="text-blush text-xs tracking-widest uppercase font-medium">
                    {article.category}
                  </span>
                  <span className="text-foreground-light/50 text-xs tracking-wider">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4 group-hover:text-blush transition-colors duration-300">
                  <Link href={`/articles/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

                <p className="text-foreground-light/70 text-sm md:text-base leading-relaxed mb-8">
                  {article.summary}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-taupe/20">
                  <div className="flex items-center gap-3">
                    {article.author.image && (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-foreground-light/10 shrink-0">
                        <Image
                          src={article.author.image}
                          alt={article.author.name}
                          fill
                          className="object-cover object-top"
                          sizes="40px"
                        />
                      </div>
                    )}
                    <div>
                      <p className="font-serif text-sm text-foreground">
                        {article.author.name}
                      </p>
                      <p className="text-foreground-light/55 text-xs">
                        {article.author.role}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/articles/${article.slug}`}
                    className="cursor-hover text-blush hover:text-blush-dark text-xs tracking-widest uppercase font-semibold transition-colors duration-300"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
