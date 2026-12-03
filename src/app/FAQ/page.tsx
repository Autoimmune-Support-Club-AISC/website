import { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Autoimmune Support Club (AUSO) (formerly AISC), where AU stands for Autoimmune and SO stands for Support, our free peer support groups, common autoimmune diseases, and the 2027 AUSO Voice Campaign.",
  keywords: [
    "AUSO FAQ",
    "AISC FAQ",
    "Autoimmune Support Club FAQ",
    "AISC is now AUSO",
    "AUSO Voice Campaign",
    "autoimmune disease questions",
    "lupus support",
    "type 1 diabetes",
    "rheumatoid arthritis",
    "multiple sclerosis",
    "celiac disease",
    "hashimoto thyroiditis",
    "crohn disease",
    "free autoimmune peer support",
    "teen chronic illness support group",
  ],
  alternates: {
    canonical: "/FAQ",
  },
  openGraph: {
    title: "Frequently Asked Questions | Autoimmune Support Club (AUSO) (formerly AISC)",
    description:
      "Detailed answers about AUSO (formerly AISC), peer support for autoimmune and chronic illnesses, specific autoimmune conditions, volunteering, and the 2027 AUSO Voice Campaign.",
    url: "/FAQ",
    type: "website",
  },
};

const faqCategories = [
  {
    category: "About AUSO (formerly AISC)",
    items: [
      {
        question: "What does AUSO stand for, and why did AISC change its name to AUSO?",
        answer:
          "AISC is now AUSO, where AU stands for Autoimmune and SO stands for Support. We originally launched as the Autoimmune Support Club (AISC) in September 2024. As our community grew across countries and partnered with student, youth, and health organizations, we adopted AUSO as a shorter, clearer name that keeps our core purpose front and center: Autoimmune Support. You may still see both names together as Autoimmune Support Club (AUSO) (formerly AISC) while we transition across platforms.",
      },
      {
        question: "When was Autoimmune Support Club (AUSO) founded and why?",
        answer:
          "AUSO (formerly AISC) was founded in September 2024 by Angel P. and Abdul Aleem Jaseer. It started from a very simple observation: people living with autoimmune diseases and invisible chronic illnesses often feel isolated, dismissed, or exhausted from explaining symptoms that others cannot see. AUSO was created to offer a warm, stigma-free space where people are listened to without judgment.",
      },
      {
        question: "Is AUSO a medical clinic, hospital, or therapy service?",
        answer:
          "No. AUSO is a peer-led emotional support and awareness community, not a medical clinic, hospital, or licensed mental health service. We do not diagnose conditions, prescribe treatments, or replace doctors and therapists. Instead, we focus on lived experience, community connection, educational articles, and emotional support alongside proper medical care.",
      },
      {
        question: "Who can join AUSO, and are there age limits?",
        answer:
          "Anyone living with an autoimmune condition, chronic illness, or ongoing unexplained symptoms is welcome to join. While a large share of our members and volunteers are teenagers and students, making AUSO proudly youth-friendly and teen-focused, adults of all ages are equally welcome.",
      },
      {
        question: "Does it cost anything to join AUSO support spaces or events?",
        answer:
          "No. Joining AUSO, attending our virtual peer support sessions, and reading our articles and educational materials are completely free. Accessibility is a core principle of our organization, because chronic illness already carries enough financial and emotional strain.",
      },
      {
        question: "Which countries does AUSO reach?",
        answer:
          "AUSO operates as an international online community with members, volunteers, and collaborators across multiple countries, including India, the UAE, and beyond. Because our sessions and resources are virtual, anyone with an internet connection can participate.",
      },
      {
        question: "Can parents, siblings, or caregivers join AUSO?",
        answer:
          "Yes. Watching someone you love deal with chronic fatigue, flare-ups, or a long diagnostic wait can be overwhelming. Family members and caregivers are welcome to read our educational articles, follow our updates, and reach out to learn how to better support someone with an autoimmune condition.",
      },
      {
        question: "How can I contact AUSO directly?",
        answer:
          "You can reach our team by email at AISC.care@gmail.com or autoimmunesupportclub@gmail.com, or through the Contact page on our website.",
      },
    ],
  },
  {
    category: "The AUSO Voice Campaign (2027)",
    items: [
      {
        question: "What is the AUSO Voice Campaign?",
        answer:
          "The AUSO Voice Campaign is a dedicated initiative directed toward building a large, high-quality public archive of real patient stories, interviews, and lived experiences from people living with autoimmune and chronic illnesses. Instead of reducing chronic illness to clinical statistics, the campaign preserves how these conditions actually feel in daily life, school, work, and family settings.",
      },
      {
        question: "When is the AUSO Voice Campaign scheduled?",
        answer:
          "The AUSO Voice Campaign is scheduled for 2027. Throughout 2027, we plan to collect, curate, and publish structured patient perspectives across different autoimmune conditions, age groups, and countries so that newly diagnosed patients, students, researchers, and families can learn directly from real voices.",
      },
      {
        question: "Why does a patient voice archive matter for autoimmune awareness?",
        answer:
          "Many autoimmune conditions take years to diagnose because symptoms like chronic fatigue, joint pain, and brain fog are invisible and easy to overlook. A well-organized, high-quality archive of patient stories helps people recognize that they are not alone, helps families understand what invisible illness looks like, and gives society a clearer picture of the real human impact of autoimmune disease.",
      },
      {
        question: "Who will be able to contribute to the 2027 AUSO Voice Campaign?",
        answer:
          "Patients, teenagers, young adults, and long-term caregivers affected by autoimmune or chronic illnesses will be able to share their stories with informed consent. Contributors will be able to choose how their story is credited, including staying anonymous if they prefer.",
      },
    ],
  },
  {
    category: "Understanding Autoimmune Diseases",
    items: [
      {
        question: "What does autoimmune mean in simple words?",
        answer:
          "Autoimmune means your body's defense system gets confused and starts attacking your own healthy cells, tissues, or organs by mistake instead of only fighting germs like bacteria and viruses.",
      },
      {
        question: "How many autoimmune diseases exist?",
        answer:
          "Doctors and researchers currently recognize more than 80 different autoimmune conditions. Some affect one specific organ, while others can affect multiple systems across the entire body.",
      },
      {
        question: "Are autoimmune diseases contagious?",
        answer:
          "No. You cannot catch an autoimmune disease from another person through touch, air, food, or close contact.",
      },
      {
        question: "What is the difference between organ-specific and systemic autoimmune diseases?",
        answer:
          "Organ-specific autoimmune diseases mainly target one organ or tissue, such as Type 1 Diabetes targeting the pancreas. Systemic autoimmune diseases, such as Lupus, can cause inflammation in multiple organs at once, including the skin, joints, kidneys, and blood vessels.",
      },
      {
        question: "Why do autoimmune diseases affect women more often than men?",
        answer:
          "Research shows that roughly 75 to 80 percent of people diagnosed with autoimmune conditions are women. Scientists believe hormonal factors, genetics on the X chromosome, and differences in immune response all play a role, though men and boys also develop autoimmune conditions.",
      },
      {
        question: "Can teenagers and children get autoimmune diseases?",
        answer:
          "Yes. Conditions such as Type 1 Diabetes, Juvenile Idiopathic Arthritis, Celiac Disease, Lupus, and Inflammatory Bowel Disease often start in childhood or the teenage years. That is one reason AUSO puts strong focus on supporting teens and students.",
      },
      {
        question: "What causes autoimmune diseases?",
        answer:
          "There is rarely one single cause. Scientists describe it as a combination of genetic susceptibility and environmental triggers, such as viral infections, high physical or emotional stress, pollution, or hormonal shifts.",
      },
      {
        question: "What is molecular mimicry in autoimmune disease?",
        answer:
          "Molecular mimicry happens when a virus or bacterium has a surface structure that closely resembles a normal human cell. After fighting off the infection, the immune system can accidentally keep attacking the similar-looking healthy tissue.",
      },
      {
        question: "What is self-tolerance?",
        answer:
          "Self-tolerance is the immune system's built-in training that teaches immune cells not to attack the body's own healthy tissues. Autoimmune conditions happen when self-tolerance breaks down.",
      },
      {
        question: "Can autoimmune diseases be cured?",
        answer:
          "Currently, most autoimmune diseases do not have a permanent cure, though many people achieve long periods of remission or low disease activity with proper medical treatment, targeted medications, and daily symptom management.",
      },
      {
        question: "What is an autoimmune flare-up?",
        answer:
          "A flare-up is a period when symptoms suddenly become stronger or new symptoms appear. Flares can be triggered by stress, poor sleep, infections, weather changes, or overexertion, and they sometimes happen without a clear warning.",
      },
      {
        question: "What is remission in an autoimmune condition?",
        answer:
          "Remission means inflammation and symptoms have calmed down significantly or disappeared for a period of time, either naturally or through treatment. Staying in touch with a doctor helps monitor remission safely.",
      },
    ],
  },
  {
    category: "Specific Autoimmune Conditions",
    items: [
      {
        question: "What is Type 1 Diabetes?",
        answer:
          "Type 1 Diabetes is an organ-specific autoimmune condition where the immune system destroys the insulin-producing beta cells in the pancreas. People with Type 1 Diabetes need daily insulin and regular blood sugar monitoring.",
      },
      {
        question: "What is Lupus (Systemic Lupus Erythematosus or SLE)?",
        answer:
          "Lupus is a systemic autoimmune disease that can cause inflammation in the skin, joints, kidneys, heart, lungs, and brain. Common symptoms include extreme fatigue, joint pain, sun sensitivity, and a butterfly-shaped rash across the cheeks and nose.",
      },
      {
        question: "What is Rheumatoid Arthritis (RA)?",
        answer:
          "Rheumatoid Arthritis occurs when the immune system attacks the lining of the joints, causing swelling, warmth, stiffness, and pain, often on both sides of the body. Early treatment helps protect joint health.",
      },
      {
        question: "What is Multiple Sclerosis (MS)?",
        answer:
          "Multiple Sclerosis is an autoimmune condition affecting the central nervous system. The immune system attacks the protective myelin sheath around nerve fibers, which can cause numbness, vision changes, fatigue, and difficulty with balance or movement.",
      },
      {
        question: "What is Celiac Disease?",
        answer:
          "Celiac Disease is an autoimmune reaction triggered by eating gluten, a protein found in wheat, barley, and rye. When someone with Celiac Disease eats gluten, their immune system damages the lining of the small intestine, affecting nutrient absorption.",
      },
      {
        question: "What is Hashimoto's Thyroiditis?",
        answer:
          "Hashimoto's Thyroiditis happens when the immune system slowly attacks the thyroid gland, often leading to an underactive thyroid (hypothyroidism). Symptoms include fatigue, weight changes, feeling cold, dry skin, and brain fog.",
      },
      {
        question: "What is Graves' Disease?",
        answer:
          "Graves' Disease is an autoimmune disorder that causes the thyroid gland to produce too much thyroid hormone (hyperthyroidism). It can lead to a fast heartbeat, anxiety, heat sensitivity, weight loss, and eye irritation.",
      },
      {
        question: "What is Psoriasis?",
        answer:
          "Psoriasis is an autoimmune skin condition where an overactive immune response causes skin cells to build up too quickly, forming raised, red, or scaly patches that can itch or feel sore.",
      },
      {
        question: "What is Psoriatic Arthritis?",
        answer:
          "Psoriatic Arthritis is an inflammatory joint condition that affects some people who have psoriasis. It causes swollen, stiff joints and tendon pain alongside skin symptoms.",
      },
      {
        question: "What is Crohn's Disease?",
        answer:
          "Crohn's Disease is a type of Inflammatory Bowel Disease (IBD) where the immune system causes chronic inflammation anywhere along the digestive tract, leading to abdominal pain, diarrhea, fatigue, and weight loss.",
      },
      {
        question: "What is Ulcerative Colitis?",
        answer:
          "Ulcerative Colitis is an Inflammatory Bowel Disease that causes long-lasting inflammation and ulcers specifically in the inner lining of the large intestine (colon) and rectum.",
      },
      {
        question: "What is Sjogren's Syndrome?",
        answer:
          "Sjogren's Syndrome is an autoimmune condition in which the immune system targets moisture-producing glands, especially the tear and saliva glands, causing severe dry eyes, dry mouth, fatigue, and joint pain.",
      },
      {
        question: "What is Ankylosing Spondylitis?",
        answer:
          "Ankylosing Spondylitis is a chronic autoimmune arthritis that mainly affects the spine and sacroiliac joints, causing back pain and stiffness, especially in the morning.",
      },
      {
        question: "What is Myasthenia Gravis?",
        answer:
          "Myasthenia Gravis is an autoimmune neuromuscular disorder that disrupts communication between nerves and muscles, leading to muscle weakness that worsens with activity and improves with rest.",
      },
      {
        question: "What is Vitiligo?",
        answer:
          "Vitiligo is an autoimmune condition where the immune system attacks melanocytes, the cells that give skin its color, resulting in smooth white patches on the skin or hair.",
      },
      {
        question: "What is Alopecia Areata?",
        answer:
          "Alopecia Areata happens when the immune system mistakenly targets hair follicles, leading to sudden, patchy hair loss on the scalp or elsewhere on the body.",
      },
      {
        question: "What is Vasculitis?",
        answer:
          "Vasculitis refers to a group of autoimmune conditions in which the immune system causes inflammation in blood vessels, which can restrict blood flow and affect organs depending on which vessels are involved.",
      },
      {
        question: "What is Guillain-Barre Syndrome (GBS)?",
        answer:
          "Guillain-Barre Syndrome is a rare autoimmune condition in which the immune system attacks the peripheral nerves, often following a viral or bacterial infection, causing tingling and muscle weakness.",
      },
      {
        question: "What is Antiphospholipid Syndrome (APS)?",
        answer:
          "Antiphospholipid Syndrome is an autoimmune disorder in which the immune system produces antibodies that make blood more likely to clot in arteries or veins.",
      },
      {
        question: "What is Addison's Disease?",
        answer:
          "Addison's Disease is an autoimmune condition where the immune system damages the adrenal glands, reducing the production of essential hormones like cortisol and aldosterone.",
      },
      {
        question: "What is Scleroderma (Systemic Sclerosis)?",
        answer:
          "Scleroderma is an autoimmune connective tissue condition that causes the body to produce too much collagen, leading to thickening or hardening of the skin and sometimes internal organs.",
      },
      {
        question: "What is Juvenile Idiopathic Arthritis (JIA)?",
        answer:
          "Juvenile Idiopathic Arthritis is the most common type of chronic arthritis in children and teenagers under 16, causing persistent joint swelling, pain, and stiffness.",
      },
    ],
  },
  {
    category: "Symptoms, Diagnosis, and Daily Life",
    items: [
      {
        question: "Can I join AUSO if I do not have an official diagnosis yet?",
        answer:
          "Yes. Receiving an accurate autoimmune diagnosis can take months or even years of doctor visits, blood tests, and uncertainty. You do not need paperwork or a confirmed diagnosis to belong here. If you are dealing with chronic symptoms, waiting for answers, or supporting someone who is, you are welcome.",
      },
      {
        question: "What are common early signs of an autoimmune condition?",
        answer:
          "Autoimmune conditions affect different parts of the body, so symptoms vary widely from person to person. Common signs include persistent fatigue that sleep does not fix, joint pain or swelling, skin rashes, digestive trouble, recurring low-grade fevers, swollen glands, and brain fog. Because these symptoms overlap with many other issues, it is important to consult a qualified doctor or rheumatologist for testing.",
      },
      {
        question: "What is chronic fatigue, and how is it different from normal tiredness?",
        answer:
          "Normal tiredness improves after a good night of sleep. Chronic fatigue from an autoimmune condition feels like a heavy, full-body exhaustion that remains even after resting, making basic tasks like studying, walking, or concentrating feel much harder.",
      },
      {
        question: "What is brain fog?",
        answer:
          "Brain fog is a common symptom where thinking feels slow, cloudy, or unfocused. People experiencing brain fog may struggle to find words, remember short-term details, or concentrate during classes or work.",
      },
      {
        question: "What kind of doctor diagnoses autoimmune diseases?",
        answer:
          "Depending on the symptoms, diagnosis is often handled by a rheumatologist (joints and systemic conditions), endocrinologist (thyroid or Type 1 Diabetes), gastroenterologist (Celiac or IBD), neurologist (MS or Myasthenia Gravis), or dermatologist (skin conditions), usually starting with a primary care physician.",
      },
      {
        question: "What is an ANA blood test?",
        answer:
          "An Antinuclear Antibody (ANA) test checks for certain autoantibodies in the blood that are common in autoimmune conditions like Lupus. A positive ANA test does not automatically mean you have an autoimmune disease on its own, so doctors interpret it alongside your symptoms and other lab work.",
      },
      {
        question: "What are biologics in autoimmune treatment?",
        answer:
          "Biologics are targeted medications made from living cells that block specific parts of the immune system driving inflammation, rather than suppressing the entire immune system like broad steroids.",
      },
      {
        question: "How does AUSO help with the mental health side of chronic illness?",
        answer:
          "Living with a body that flares unpredictably often brings anxiety, grief, frustration, and loneliness. In school or at work, people with invisible symptoms frequently feel pressured to prove that they are actually unwell. AUSO gives members a place where no one questions whether their pain or fatigue is real, helping turn isolation into steady peer encouragement.",
      },
      {
        question: "How can I manage unpredictable flare-ups and chronic fatigue day to day?",
        answer:
          "Managing flare-ups usually involves pacing your energy, tracking triggers, following your doctor's treatment plan, and leaning on people who understand when you need to rest. Inside AUSO, members share practical day-to-day habits for balancing school, work, rest, and medical appointments without guilt.",
      },
    ],
  },
  {
    category: "Volunteering, Articles, and Partnering",
    items: [
      {
        question: "How can I volunteer or become an Associate or Lead Volunteer at AUSO?",
        answer:
          "We welcome student volunteers, writers, designers, researchers, Associates, and Lead Volunteers who care about chronic illness advocacy. You can apply through our Volunteer Applications link or reach out via our Contact page or email AISC.care@gmail.com and autoimmunesupportclub@gmail.com.",
      },
      {
        question: "How does AUSO track and approve volunteer hours?",
        answer:
          "Regular volunteers log and submit a record of their completed work and hours through our volunteer tracking system. Once submitted, their respective department Lead Volunteer, HR, or the Founders review the work and approve the logged hours before they are credited toward official volunteer verification.",
      },
      {
        question: "Do volunteers receive official hour verification or certificates?",
        answer:
          "Yes. Once a volunteer's submitted work and hours are reviewed and approved by a department lead, HR, or a Founder, AUSO can issue official volunteer hour verification or certificates reflecting their verified contributions.",
      },
      {
        question: "Can I write an article for AUSO, and do I receive credit?",
        answer:
          "Yes. Contributors who write educational articles or lived-experience pieces receive full author attribution, including their name, role, photo (if provided), and a link to their LinkedIn or profile on our Articles page.",
      },
      {
        question: "How can student clubs, nonprofits, or health organizations partner with AUSO?",
        answer:
          "We actively collaborate with student-led communities, youth initiatives, research groups, hospitals, and chronic illness nonprofits through our Network program. Partners can co-host awareness sessions, student meetups, and educational workshops. You can view our current partners on the Our Network page and contact us to propose a collaboration.",
      },
      {
        question: "How does AUSO protect member privacy and safety?",
        answer:
          "We take privacy seriously, especially because many of our members are young people sharing personal health experiences. We never sell personal data, we require explicit consent before publishing any volunteer profile, partner listing, or article credit, and we enforce respectful conduct rules across all community spaces. Full details are available in our Privacy Policy and Terms & Conditions.",
      },
    ],
  },
];

export default function FullFAQPage() {
  const allQuestions = faqCategories.flatMap((cat) => cat.items);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allQuestions.map((item) => ({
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

      <main className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/3 opacity-35 pointer-events-none">
          <OrganicShape variant="blob" color="var(--color-blush)" size={380} />
        </div>
        <div className="absolute bottom-1/4 left-0 -z-10 -translate-x-1/3 opacity-25 pointer-events-none">
          <OrganicShape variant="heart" color="var(--color-taupe)" size={280} />
        </div>

        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-blush text-xs tracking-widest uppercase mb-3">
              Help &amp; Information
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-5">
              Frequently Asked Questions
            </h1>
            <p className="text-foreground-light/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Detailed answers about Autoimmune Support Club (AUSO) (formerly
              AISC), where AU stands for Autoimmune and SO stands for Support,
              common autoimmune conditions, our free peer community, and the
              2027 AUSO Voice Campaign.
            </p>
          </div>

          <OrganicDivider
            variant="heartWave"
            color="var(--color-blush)"
            colorAlt="var(--color-taupe)"
            className="mb-14"
          />

          <div className="space-y-16">
            {faqCategories.map((section) => (
              <section key={section.category} className="space-y-6">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground border-b border-taupe/25 pb-3">
                  {section.category}
                </h2>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <article
                      key={item.question}
                      className="glass-card rounded-3xl p-7 md:p-8"
                    >
                      <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                        {item.question}
                      </h3>
                      <p className="text-foreground-light/85 text-sm md:text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <OrganicDivider
            variant="wave"
            color="var(--color-taupe)"
            colorAlt="var(--color-blush)"
            className="my-16"
          />

          <section className="glass-card-organic p-10 text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
              Still have questions?
            </h2>
            <p className="text-foreground-light/70 text-sm md:text-base leading-relaxed mb-6">
              You can also read our plain-language guide on{" "}
              <Link href="/autoimmune" className="text-blush hover:underline">
                what autoimmune means
              </Link>{" "}
              or reach out directly to our team.
            </p>
            <Link
              href="/contact"
              className="glow-button-warm inline-block bg-blush hover:bg-blush-dark text-white px-7 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
            >
              Contact Us
            </Link>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
