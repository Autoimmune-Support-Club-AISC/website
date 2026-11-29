"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";
import MaskedTextReveal from "@/components/MaskedTextReveal";
import { networkCategories, NetworkLink } from "@/data/network";

function LinkIcon({ type }: { type: NetworkLink["type"] }) {
  switch (type) {
    case "website":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "discord":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    default:
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
  }
}

export default function NetworkClient() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-24">
        <OrganicShape
          variant="heart"
          color="var(--color-blush)"
          size={400}
          className="top-[15%] right-[-5%]"
          delay={0.3}
        />
        <OrganicShape
          variant="concave"
          color="var(--color-taupe)"
          size={250}
          className="bottom-[20%] left-[5%]"
          delay={0.6}
        />
        <OrganicShape
          variant="puzzle"
          color="var(--color-blush)"
          size={120}
          className="top-[50%] left-[20%] opacity-20"
          delay={1}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-blush text-sm tracking-widest uppercase mb-6"
          >
            Our Network
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight mb-8"
          >
            Together in care.
            <br />
            Connected by purpose.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-foreground-light/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            We collaborate with student-led communities, research collectives,
            nonprofits, and health organizations who share our belief that
            compassion grows stronger together.
          </motion.p>
        </div>
      </section>

      {networkCategories.map((category, categoryIdx) => (
        <div key={category.id}>
          <OrganicDivider
            variant={categoryIdx % 2 === 0 ? "heartWave" : "wave"}
            color={categoryIdx % 2 === 0 ? "var(--color-blush)" : "var(--color-taupe)"}
            colorAlt={categoryIdx % 2 === 0 ? "var(--color-taupe)" : "var(--color-olive)"}
            flip={categoryIdx % 2 === 1}
          />

          <section
            id={category.id}
            className="relative py-24 md:py-36 px-6 overflow-hidden scroll-mt-24"
          >
            <div className="max-w-5xl mx-auto">
              {/* Category Header */}
              <div className="text-center mb-16 max-w-2xl mx-auto">
                <MaskedTextReveal
                  variant={categoryIdx % 2 === 0 ? "heart" : "blob"}
                  shapeColor="var(--color-taupe)"
                  shapeColorAlt="var(--color-blush)"
                >
                  <p className="text-blush text-xs tracking-widest uppercase mb-3">
                    Partner Category
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                    {category.title}
                  </h2>
                  <p className="text-foreground-light/60 text-base md:text-lg leading-relaxed">
                    {category.subtitle}
                  </p>
                </MaskedTextReveal>
              </div>

              {/* Organizations or Empty State */}
              {category.organizations.length > 0 ? (
                <div
                  className={
                    category.organizations.length === 1
                      ? "max-w-xl mx-auto"
                      : "grid grid-cols-1 md:grid-cols-2 gap-10"
                  }
                >
                  {category.organizations.map((org, orgIdx) => (
                    <motion.article
                      key={org.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: orgIdx * 0.15 }}
                      whileHover={{ y: -8, transition: { duration: 0.4 } }}
                      className="relative p-10 md:p-12 text-center group cursor-hover"
                    >
                      {/* Wobbly organic background matching Contact cards */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blush/10 to-taupe/10 border border-blush/20 backdrop-blur-md -z-10 animate-blob group-hover:bg-blush/15 group-hover:shadow-[0_20px_60px_rgba(215,154,125,0.15)] transition-all duration-500" />

                      {/* Soft Logo */}
                      <div className="relative w-44 h-20 mx-auto mb-6 rounded-2xl bg-white/95 border border-taupe/20 shadow-xs flex items-center justify-center overflow-hidden p-3">
                        <Image
                          src={org.logo}
                          alt={`${org.name} logo`}
                          fill
                          className="object-contain p-2.5"
                          sizes="176px"
                        />
                      </div>

                      <p className="text-blush text-xs tracking-widest uppercase mb-2">
                        {org.type}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
                        {org.name}
                      </h3>

                      <p className="text-foreground-light/70 text-sm md:text-base leading-relaxed mb-8">
                        {org.description}
                      </p>

                      {/* Links */}
                      <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-taupe/20">
                        {org.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-hover inline-flex items-center gap-2 text-foreground-light/70 hover:text-blush text-sm transition-colors duration-300"
                          >
                            <LinkIcon type={link.type} />
                            <span>{link.label}</span>
                          </a>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                  className="glass-card-organic p-10 md:p-14 text-center max-w-2xl mx-auto"
                >
                  <p className="font-serif text-xl md:text-2xl text-foreground/80 italic mb-4">
                    Growing with care.
                  </p>
                  <p className="text-foreground-light/60 text-sm md:text-base leading-relaxed mb-6">
                    We are welcoming hospitals, NGOs, nonprofits, and chronic
                    illness organizations to partner with us.
                  </p>
                  <Link
                    href="/contact"
                    className="cursor-hover text-blush hover:text-blush-dark text-sm tracking-widest uppercase font-medium transition-colors duration-300"
                  >
                    Connect with our team &rarr;
                  </Link>
                </motion.div>
              )}
            </div>
          </section>
        </div>
      ))}

      <OrganicDivider
        variant="heartWave"
        color="var(--color-blush)"
        colorAlt="var(--color-taupe)"
      />

      {/* Join Network CTA */}
      <section className="relative py-24 md:py-36 px-6 overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="glass-card-organic p-10 md:p-16 text-center"
          >
            <p className="text-blush text-xs tracking-widest uppercase mb-3">
              Collaborate
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-5">
              Become Part of Our Network
            </h2>
            <p className="text-foreground-light/60 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              If your organization supports young people, research, or chronic
              illness communities, we would love to hear from you.
            </p>
            <Link
              href="/contact"
              className="glow-button-warm inline-block bg-blush hover:bg-blush-dark text-white px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:scale-105 active:scale-95"
            >
              Partner With Us
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
