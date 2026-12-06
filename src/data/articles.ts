export interface ArticleSubsection {
  label: string;
  text: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subsections?: ArticleSubsection[];
  closingParagraph?: string;
}

export interface ArticleAuthor {
  name: string;
  byline: string;
  role: string;
  image?: string;
  linkedin?: string;
  appreciation: string;
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  summary: string;
  author: ArticleAuthor;
  sections: ArticleSection[];
}

const OPS_ARTICLES_URL =
  process.env.NEXT_PUBLIC_OPS_ARTICLES_URL ||
  "https://auso-mail-worker.auso-mail.workers.dev/api/ops/public/articles";

export async function getAllArticles(): Promise<Article[]> {
  try {
    const res = await fetch(OPS_ARTICLES_URL, { next: { revalidate: 60 } });
    if (res.ok) {
      const data = (await res.json()) as { articles?: Article[] };
      const remote = data.articles || [];
      const seen = new Set(remote.map((a) => a.slug));
      return [...remote, ...articles.filter((a) => !seen.has(a.slug))];
    }
  } catch {
    // Fallback to static articles if Worker is unreachable during offline build
  }
  return articles;
}

export const articles: Article[] = [
  {
    slug: "friendly-fire-why-the-body-attacks-itself",
    title: "Friendly Fire: Why the Body Attacks Itself",
    subtitle:
      "Understanding how the immune system loses self-tolerance, what living with invisible symptoms feels like, and why awareness lights the path forward.",
    category: "Autoimmune Science & Awareness",
    readTime: "7 min read",
    summary:
      "An accessible guide to how the immune system works, why self-tolerance breaks down in autoimmune conditions, the invisible daily reality of chronic fatigue and brain fog, and the hope ahead in personalized medicine.",
    author: {
      name: "Sruthinaya Baskaran",
      byline: "WRITTEN BY: SRUTHINAYA B, VOLUNTEER, AUSO (formerly AISC)",
      role: "Article and Content Writing Volunteer",
      image: "/team/Sruthinaya_B.webp",
      linkedin: "https://www.linkedin.com/in/sruthinaya-baskaran-418143323",
      appreciation:
        "This article was written entirely by Sruthinaya Baskaran. We deeply appreciate and applaud her thoughtful research, clarity, and dedication to raising autoimmune awareness for our community.",
    },
    sections: [
      {
        heading: "1. The Biological Foundation: Our Internal Security",
        paragraphs: [
          "To understand why the body might turn against itself, we first need to look at how a healthy immune system works. Think of your immune system as a highly trained security force. Its primary mission is to protect you from invaders like bacteria, viruses, and toxins. This system is split into two main squads. First is the Innate Immunity, which is like a permanent wall that reacts immediately to any threat. The second is the Adaptive Immunity, which is much more specialized. This squad includes cells known as B-cells and T-cells. These cells are unique because they have a memory. They learn exactly what a specific germ looks like so that if it ever tries to enter your body again, they can stop it before you even feel sick.",
          'In a normal state, this security force follows a very strict rule: never attack the home team. They spend their lives scanning every cell they meet. When they see your own cells, they recognize them as "self" and move on. It is a perfect balance of power and restraint that keeps us alive and healthy every single day.',
        ],
      },
      {
        heading: "2. The Concept of Self-Tolerance",
        paragraphs: [
          "The most amazing feature of our immune system is a process called Self-Tolerance. This is essentially a peace treaty that the immune system signs with the body's own tissues. To make sure this treaty is followed, your body has two major training centers:",
        ],
        subsections: [
          {
            label: "Central Tolerance",
            text: 'This happens in places like the thymus and bone marrow. Here, young immune cells are tested. If an immune cell shows that it might want to attack your own healthy tissue, it is immediately removed through a process called Apoptosis, or programmed cell death. This ensures that only the "safe" cells are allowed to enter the bloodstream.',
          },
          {
            label: "Peripheral Tolerance",
            text: "There is also a second safety net. Sometimes, a few rogue cells manage to sneak past the first training center. To catch them, the body uses Regulatory T-cells. Think of these as the supervisors or police officers of the immune system. They patrol the body and quiet down any immune cells that start acting aggressively toward your own organs.",
          },
        ],
      },
      {
        heading: "3. What are Autoimmune Diseases?",
        paragraphs: [
          "An autoimmune disease is what happens when that peace treaty and training fail. The security force suddenly suffers from an identity crisis. They lose the ability to tell the difference between a dangerous virus and your own healthy organs. Instead of protecting you, they begin to launch attacks on your own body. This results in Chronic Inflammation, which is a long-lasting swelling and redness that can cause permanent damage to tissues over time. These diseases are usually grouped into two categories:",
        ],
        subsections: [
          {
            label: "Organ-Specific diseases",
            text: "These target one specific part of the body. A common example is Type 1 Diabetes, where the immune system destroys the cells in the pancreas that make insulin.",
          },
          {
            label: "Systemic diseases",
            text: "These are much broader and can attack multiple parts of the body at the same time. For instance, in conditions like Lupus, the immune system might attack the skin, the joints, and the kidneys all at once.",
          },
        ],
        closingParagraph:
          "There are over 80 different types of these conditions known to science today.",
      },
      {
        heading: '4. The "Perfect Storm": Causes and Risk Factors',
        paragraphs: [
          'A very common question is: "Why did this happen to me?" Scientists believe that autoimmune diseases are caused by a combination of factors, often called a "perfect storm."',
        ],
        subsections: [
          {
            label: "Genetic Susceptibility",
            text: "This means that some people are born with genes that make their immune system more likely to get confused. However, having the genes does not mean you will definitely get the disease; you often need a trigger from the environment to start the process.",
          },
          {
            label: "Environmental Triggers",
            text: "These triggers can include pollution, certain chemicals, or even high levels of emotional and physical stress.",
          },
          {
            label: "Molecular Mimicry",
            text: "This happens when a virus or bacteria has a physical structure that looks almost exactly like a human cell. When the immune system creates an army to fight the virus, that army accidentally keeps fighting the human cells that look similar. It is a case of mistaken identity that leads to a long-term internal conflict.",
          },
        ],
      },
      {
        heading: "5. Symptoms and the Impact on Daily Life",
        paragraphs: [
          'Living with an autoimmune condition is often described as a full-time job. The symptoms can be very difficult because they are often "invisible." A patient might look perfectly healthy to their friends and colleagues, but on the inside, they are struggling with intense symptoms.',
        ],
        subsections: [
          {
            label: "Chronic Fatigue",
            text: "This is not the same as being tired after a long day; it is an overwhelming exhaustion that does not go away with sleep. It feels like your body's battery is constantly drained.",
          },
          {
            label: "Brain Fog",
            text: "This makes it feel like you are trying to think through a thick cloud. This can lead to memory problems and difficulty concentrating at work or school.",
          },
        ],
        closingParagraph:
          'Because these symptoms cannot be seen on the outside, many patients face a psychological burden. They often feel that they have to "prove" they are sick to their family or employers, which adds an extra layer of stress to an already difficult situation.',
      },
      {
        heading: "6. The Social Reality and the Indian Context",
        paragraphs: [
          "In India, we are seeing a significant rise in autoimmune cases, especially in urban areas. This is likely due to changes in our environment and lifestyle.",
        ],
        subsections: [
          {
            label: "Gender Prevalence",
            text: "In many of these diseases, women are affected far more often than men. For example, in Lupus, nearly 90 percent of patients are women. This often creates a unique social burden in the Indian context, where women may face stigma in their personal lives or find it difficult to manage traditional household roles.",
          },
          {
            label: "Diagnostic Odyssey",
            text: 'Because the symptoms can be vague, it often takes years and many different doctors before a patient receives the correct diagnosis. In rural areas, the lack of specialized rheumatologists can make this even harder. Many people are told they are just "weak" or "stressed" when they are actually dealing with a serious medical condition.',
          },
        ],
      },
      {
        heading: "7. Diagnosis and Treatment",
        paragraphs: [
          'To diagnose these conditions, doctors look for Autoantibodies in the blood. These are specific markers that show the immune system is attacking the body. They also look for high levels of inflammation. While we do not have a complete cure yet, modern medicine has made huge progress. In the past, the only option was to use strong steroids that affected the whole body. Today, we have Biologics. Biologics are a type of precision medicine. Instead of shutting down your entire immune system, they act like a "smart missile" that only targets the specific part of the immune system that is causing the trouble. This helps to reduce symptoms while keeping the rest of your immune system strong enough to fight off actual infections.',
          "Managing these diseases also involves lifestyle changes, like anti-inflammatory diets and stress-reduction techniques like yoga.",
        ],
      },
      {
        heading: "8. Current Research and Future Hope",
        paragraphs: [
          'The future of autoimmune research is incredibly exciting. We are moving toward a world of Personalized Medicine. Scientists are working on ways to "reset" the immune system through treatments like CAR-T cell therapy, which was originally used for cancer. There is also a lot of focus on the Gut Microbiome. Since a large portion of your immune cells live in your gut, researchers are looking at how healthy bacteria can help "calm down" an overactive immune system. There is also hope in the field of gene editing to fix the genetic "glitches" that cause the immune system to fail.',
        ],
      },
      {
        heading: "9. The Mind-Body Connection & Emotional Journey",
        paragraphs: [
          "Beyond the physical challenges, navigating an autoimmune condition carries an immense psychological and emotional weight. Dealing with unpredictable flare-ups, invisible pain, and prolonged diagnostic uncertainty often fosters feelings of isolation, anxiety, and grief. It is absolutely crucial to acknowledge that your emotional struggles are just as real as your physical symptoms. If you are navigating this path, please remember: you are not alone. Connecting with support networks, seeking counseling, and sharing your journey with a compassionate community can bridge the gap from isolating confusion to shared strength and resilience.",
        ],
      },
      {
        heading: "10. Conclusion: Awareness as a Path to Wellness",
        paragraphs: [
          'At its heart, an autoimmune disease is a story of a body that has forgotten its own identity. It is a complex and often painful journey, but it is one that no one should have to walk alone. Awareness is our most powerful tool. By teaching the public about "Friendly Fire," we can help patients get diagnosed faster and ensure they receive the empathy they deserve from society. If you or someone you know is struggling with these "invisible" symptoms, remember that understanding the science is the first step toward regaining control. With the right care, support, and medical guidance, it is possible to move from a state of internal war to a state of manageable peace.',
        ],
      },
    ],
  },
];
