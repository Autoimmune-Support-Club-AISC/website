import { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Autoimmune Support Club (AUSO) (formerly AISC). Learn how we collect, use, protect, and respect your personal information worldwide.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <main className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/3 opacity-30 pointer-events-none">
          <OrganicShape variant="blob" color="var(--color-blush)" size={360} />
        </div>
        <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/3 opacity-25 pointer-events-none">
          <OrganicShape variant="concave" color="var(--color-taupe)" size={280} />
        </div>

        <div className="max-w-3xl mx-auto px-6">
          <p className="text-blush text-xs tracking-widest uppercase mb-3">
            Legal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-foreground-light/60 text-sm mb-10">
            Effective Date: December 3, 2026 &middot; Autoimmune Support Club
            (AUSO) (formerly AISC)
          </p>

          <OrganicDivider
            variant="wave"
            color="var(--color-taupe)"
            colorAlt="var(--color-blush)"
            className="mb-12"
          />

          <div className="space-y-10 text-foreground-light/85 text-sm md:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                1. Who We Are and Scope
              </h2>
              <p>
                Autoimmune Support Club (AUSO) (formerly AISC) operates our
                official website and related community channels. We are a
                community-led peer support organization for people living with
                autoimmune diseases and chronic illnesses. This Privacy Policy
                explains how we collect, use, store, and protect personal
                information from visitors, community members, volunteers,
                article contributors, and partner organizations worldwide.
              </p>
              <p>
                We aim to comply with applicable international data protection
                standards, including the European Union General Data Protection
                Regulation (GDPR), the UK GDPR, the Digital Personal Data
                Protection Act, 2023 (India), and applicable United States state
                privacy laws.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                2. Information We Collect
              </h2>
              <p>
                We collect only the information you choose to share with us or
                that is strictly necessary to keep the website working safely:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Contact and Inquiry Details:</strong> Name, email
                  address, and message content when you submit a form on our
                  Contact page or email us at AISC.care@gmail.com or
                  autoimmunesupportclub@gmail.com.
                </li>
                <li>
                  <strong>Volunteer and Partner Applications:</strong>{" "}
                  Application details, organization names, links, logos, and
                  submitted biographies when you apply to volunteer, publish an
                  article, or join Our Network.
                </li>
                <li>
                  <strong>Health and Personal Stories (Voluntary):</strong> Because
                  our community centers on chronic illness, you may choose to
                  mention health experiences in messages or submissions. We treat
                  any health-related information with strict confidentiality and
                  never sell or use it for advertising.
                </li>
                <li>
                  <strong>Technical and Usage Data:</strong> Standard server and
                  hosting logs (such as browser type, device type, approximate
                  region, and pages visited) used to maintain security, prevent
                  abuse, and improve site performance.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                3. How We Use Your Information
              </h2>
              <p>We process your information only for legitimate, specific purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Responding to support inquiries, messages, and partnership
                  requests.
                </li>
                <li>
                  Reviewing volunteer applications and coordinating community
                  activities.
                </li>
                <li>
                  Publishing approved partner listings, team profiles, and
                  attributed articles with explicit consent.
                </li>
                <li>
                  Protecting the website against spam, unauthorized access, and
                  security threats.
                </li>
                <li>Complying with legal obligations when required by law.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                4. Legal Bases for Processing
              </h2>
              <p>
                Depending on your location, we rely on one or more of the
                following legal bases: your explicit consent (for example, when
                submitting a form or consenting to public attribution), our
                legitimate interest in operating a safe peer support platform,
                and compliance with applicable legal duties. You may withdraw
                consent at any time by contacting us at AISC.care@gmail.com or
                autoimmunesupportclub@gmail.com.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                5. Young People and Teen Privacy
              </h2>
              <p>
                AUSO welcomes teenagers and young adults alongside people of all
                ages. We do not knowingly collect personal data from children
                under the minimum age of digital consent in their jurisdiction
                (such as 13 in the United States, 13 to 16 in the EEA/UK, or
                under 18 without verifiable parental or guardian consent where
                required under India&apos;s DPDP Act) without appropriate
                permission. If a parent or guardian believes a minor has shared
                personal data without required consent, please email
                AISC.care@gmail.com and we will delete it promptly.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                6. Sharing, Storage, and Third-Party Services
              </h2>
              <p>
                We never sell, rent, or trade your personal information. We may
                use trusted infrastructure providers (such as website hosting,
                Firebase authentication and database services, and email tools)
                solely to run this website. These providers process data only on
                our behalf and under appropriate security safeguards.
              </p>
              <p>
                Our website contains links to external platforms (including
                Instagram, Threads, LinkedIn, YouTube, Linktree, and partner
                websites or Discord servers). Once you leave our website,
                the privacy practices of those third-party sites apply.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                7. Data Retention and Security
              </h2>
              <p>
                We keep personal data only for as long as needed to fulfill the
                purpose for which it was collected, or as required by law. We use
                reasonable technical and organizational measures, including
                HTTPS encryption and restricted administrative access, to
                protect your data. No internet transmission is completely immune
                from risk, so please avoid sending sensitive medical records
                through general contact forms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                8. Your Privacy Rights
              </h2>
              <p>
                Regardless of where you live, you may contact us to request:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access to a copy of the personal data we hold about you.</li>
                <li>Correction of inaccurate or incomplete information.</li>
                <li>Deletion of your personal data or removal of a public profile or article credit.</li>
                <li>Withdrawal of consent or objection to specific processing.</li>
              </ul>
              <p>
                To exercise any of these rights, email{" "}
                <a
                  href="mailto:AISC.care@gmail.com"
                  className="text-blush hover:underline"
                >
                  AISC.care@gmail.com
                </a>{" "}
                or{" "}
                <a
                  href="mailto:autoimmunesupportclub@gmail.com"
                  className="text-blush hover:underline"
                >
                  autoimmunesupportclub@gmail.com
                </a>
                . We will respond within a reasonable timeframe and in line with
                applicable law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                9. Updates to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our services or legal requirements. The updated
                version will be posted on this page with a revised effective
                date.
              </p>
            </section>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
