import { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";

export const metadata: Metadata = {
  title: "What Does Autoimmune Mean? Simple Guide",
  description:
    "What does autoimmune mean in simple words? Learn how the immune system works, common autoimmune conditions, everyday symptoms, and how Autoimmune Support Club (AUSO) (formerly AISC) supports patients.",
  keywords: [
    "what does autoimmune mean",
    "autoimmune disease in simple words",
    "what is an autoimmune condition",
    "autoimmune symptoms",
    "autoimmune support club",
    "AUSO",
    "AISC is now AUSO",
    "chronic fatigue autoimmune",
    "invisible illness",
  ],
  alternates: {
    canonical: "/autoimmune",
  },
  openGraph: {
    title: "What Does Autoimmune Mean? | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "A clear, simple explanation of what autoimmune means, common symptoms, examples of autoimmune conditions, and where to find peer support.",
    url: "/autoimmune",
    type: "article",
  },
};

const commonConditions = [
  {
    name: "Type 1 Diabetes",
    detail:
      "The immune system attacks the insulin-making cells in the pancreas, affecting blood sugar control.",
  },
  {
    name: "Lupus (SLE)",
    detail:
      "The immune system can cause inflammation across several parts of the body, including skin, joints, and kidneys.",
  },
  {
    name: "Rheumatoid Arthritis",
    detail:
      "The immune system targets the lining of the joints, leading to pain, stiffness, and swelling.",
  },
  {
    name: "Celiac Disease",
    detail:
      "Eating gluten triggers an immune reaction that damages the lining of the small intestine.",
  },
  {
    name: "Psoriasis",
    detail:
      "An overactive immune response speeds up skin cell growth, creating thick, scaly patches.",
  },
  {
    name: "Hashimoto's Thyroiditis",
    detail:
      "The immune system attacks the thyroid gland, which often slows down energy and metabolism.",
  },
];

const simpleFaqs = [
  {
    question: "What does autoimmune mean in simple words?",
    answer:
      "Autoimmune means your body's defense system gets confused and attacks your own healthy cells by mistake instead of only fighting germs.",
  },
  {
    question: "Are autoimmune diseases contagious?",
    answer:
      "No. You cannot catch an autoimmune disease from another person like a cold or flu.",
  },
  {
    question: "Why are autoimmune symptoms often called invisible?",
    answer:
      "Many major symptoms, such as deep fatigue, joint pain, dizziness, and brain fog, happen inside the body. Someone can look completely fine on the outside while feeling exhausted or in pain.",
  },
];

export default function AutoimmunePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "What Does Autoimmune Mean? Simple Guide",
    description:
      "Plain-language explanation of autoimmune diseases, symptoms, examples, and peer support through Autoimmune Support Club (AUSO) (formerly AISC).",
    url: "/autoimmune",
    about: {
      "@type": "MedicalCondition",
      name: "Autoimmune disease",
    },
    publisher: {
      "@type": "Organization",
      name: "Autoimmune Support Club (AUSO) (formerly AISC)",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: simpleFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/3 opacity-35 pointer-events-none">
          <OrganicShape variant="heart" color="var(--color-blush)" size={360} />
        </div>
        <div className="absolute bottom-1/4 left-0 -z-10 -translate-x-1/3 opacity-25 pointer-events-none">
          <OrganicShape variant="blob" color="var(--color-taupe)" size={300} />
        </div>

        <div className="max-w-3xl mx-auto px-6">
          <p className="text-blush text-xs tracking-widest uppercase mb-3">
            Simple Guide
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-6">
            What Does Autoimmune Mean?
          </h1>
          <p className="text-foreground-light/80 text-lg md:text-xl leading-relaxed mb-10">
            In simple words, <strong>autoimmune</strong> means your body&apos;s
            built-in defense system gets confused and starts attacking your own
            healthy cells by mistake.
          </p>

          <OrganicDivider
            variant="wave"
            color="var(--color-taupe)"
            colorAlt="var(--color-blush)"
            className="mb-12"
          />

          <div className="space-y-12 text-foreground-light/85 text-base md:text-lg leading-relaxed">
            <section className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                How a healthy immune system works
              </h2>
              <p>
                Every day, your immune system acts like a guard inside your body.
                Its job is to spot harmful invaders like viruses, bacteria, and
                infections, clear them out, and leave your healthy organs,
                tissues, and joints alone.
              </p>
              <p>
                Normally, the immune system knows the difference between an
                outside germ and your own body. In medical terms, this ability to
                recognize your own cells as safe is called self-tolerance.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                What happens in an autoimmune condition
              </h2>
              <p>
                When someone has an autoimmune condition, that recognition
                system stops working properly. Instead of targeting only germs,
                the immune system treats healthy parts of the body as threats
                and causes ongoing inflammation.
              </p>
              <p>
                Because the immune system exists throughout the whole body, an
                autoimmune reaction can affect one specific organ or several
                systems at the same time. Doctors and scientists recognize more
                than 80 different autoimmune conditions today.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                Common examples of autoimmune conditions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {commonConditions.map((condition) => (
                  <div
                    key={condition.name}
                    className="glass-card rounded-2xl p-6"
                  >
                    <h3 className="font-serif text-lg text-foreground mb-2">
                      {condition.name}
                    </h3>
                    <p className="text-foreground-light/75 text-sm leading-relaxed">
                      {condition.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                What symptoms feel like day to day
              </h2>
              <p>
                Symptoms depend on which part of the body is inflamed, and they
                often come in waves called flare-ups. Common symptoms include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Deep fatigue:</strong> A heavy exhaustion that sleep
                  does not fix.
                </li>
                <li>
                  <strong>Pain and swelling:</strong> Aching joints, sore
                  muscles, or localized inflammation.
                </li>
                <li>
                  <strong>Brain fog:</strong> Trouble focusing, remembering
                  details, or thinking clearly.
                </li>
                <li>
                  <strong>Skin, gut, or fever changes:</strong> Rashes,
                  digestive discomfort, or recurring low-grade fevers.
                </li>
              </ul>
              <p>
                Because many of these symptoms cannot be seen from the outside,
                people living with autoimmune conditions often struggle to get a
                fast diagnosis or explain what they are going through to friends,
                teachers, or employers.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                Medical care and peer support
              </h2>
              <p>
                Autoimmune conditions are not contagious, and you cannot catch
                one from someone else. While there is not one single cure for
                every autoimmune disease, doctors can often calm the immune
                response with targeted medications, anti-inflammatory care, and
                steady monitoring.
              </p>
              <p>
                Emotional support matters just as much. That is why{" "}
                <strong>Autoimmune Support Club (AUSO) (formerly AISC)</strong>,
                where AU stands for Autoimmune and SO stands for Support, exists:
                to give patients, teenagers, and adults a free, welcoming space
                where they do not have to explain or prove their illness.
              </p>
            </section>
          </div>

          <OrganicDivider
            variant="heartWave"
            color="var(--color-blush)"
            colorAlt="var(--color-taupe)"
            className="my-16"
          />

          <section className="glass-card-organic p-10 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
              Want to learn more?
            </h2>
            <p className="text-foreground-light/70 text-sm md:text-base leading-relaxed mb-6 max-w-xl mx-auto">
              Read our volunteer-written deep dive on immune self-tolerance, or
              explore answers in our full FAQ.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/articles/friendly-fire-why-the-body-attacks-itself"
                className="glow-button-warm inline-block bg-blush hover:bg-blush-dark text-white px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                Read Friendly Fire Article
              </Link>
              <Link
                href="/FAQ"
                className="inline-block border border-blush/35 text-blush hover:bg-blush/10 px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                Visit Full FAQ
              </Link>
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
