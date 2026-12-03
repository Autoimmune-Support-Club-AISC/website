import { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import OrganicShape, { OrganicDivider } from "@/components/OrganicShapes";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of Autoimmune Support Club (AUSO) (formerly AISC) website, peer support spaces, articles, and community resources.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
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
            Terms &amp; Conditions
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
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using our official website or participating in
                activities organized by Autoimmune Support Club (AUSO) (formerly
                AISC), you agree to these Terms &amp; Conditions and our Privacy
                Policy. If you do not agree, please do not use this website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                2. No Medical, Diagnostic, or Therapeutic Advice
              </h2>
              <p>
                AUSO (formerly AISC) is a peer-led emotional support and
                awareness community. We are not doctors, licensed therapists, or
                healthcare providers. All articles, FAQ entries, whitepapers,
                support group conversations, and resources on this website are
                provided strictly for general informational and peer support
                purposes.
              </p>
              <p>
                Nothing on this website constitutes medical advice, diagnosis,
                or treatment, nor does it create a doctor-patient or
                therapist-client relationship. Always seek the advice of a
                qualified physician or healthcare professional regarding any
                medical condition, symptom, or treatment plan. If you are in a
                medical or mental health emergency, contact your local emergency
                services immediately.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                3. Community Conduct and Acceptable Use
              </h2>
              <p>
                To keep our community safe and respectful, you agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Harass, bully, discriminate against, or demean any member,
                  volunteer, or partner.
                </li>
                <li>
                  Offer unverified medical cures, sell unproven treatments, or
                  give prescriptive medical instructions to others.
                </li>
                <li>
                  Share another member&apos;s personal or health information
                  outside the community without their explicit permission.
                </li>
                <li>
                  Attempt to disrupt, scrape maliciously, or gain unauthorized
                  access to our website, admin routes, or connected services.
                </li>
              </ul>
              <p>
                We reserve the right to remove content or restrict access to
                community spaces if these standards are violated.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                4. Intellectual Property and Submissions
              </h2>
              <p>
                Unless stated otherwise, the design, branding, logos, and
                original content on this site belong to Autoimmune Support Club
                (AUSO) (formerly AISC) or our attributed contributors. Articles
                published with author attribution remain credited to their
                respective authors, and partner logos remain the property of
                their respective organizations.
              </p>
              <p>
                When you submit an article, story, or partner listing with
                publication consent, you grant AUSO a non-exclusive,
                royalty-free license to display and share that material on our
                website and official channels with proper attribution, until you
                request its removal.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                5. Third-Party Links and Partner Organizations
              </h2>
              <p>
                Our Network page and other sections link to independent partner
                organizations, social platforms, and external resources. AUSO
                does not control and is not responsible for the content,
                policies, or actions of third-party websites or organizations.
                Inclusion in Our Network indicates a community collaboration and
                not an endorsement of medical services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-foreground">
                6. Terms of Termination (Partners, Associates, Volunteers, and Lead Volunteers)
              </h2>
              <p>
                Participation with Autoimmune Support Club (AUSO) (formerly AISC)
                as an Organization Partner, Associate, Volunteer, Lead Volunteer,
                or Community Member is voluntary and non-employment based unless
                expressly agreed otherwise in a separate written contract.
                Termination of any such role or partnership is governed by the
                following terms:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Organization Partners:</strong> Either AUSO or a
                  partner organization may end a collaboration or remove a
                  listing from Our Network at any time by written notice via
                  email. AUSO may also terminate a partnership immediately if a
                  partner misrepresents AUSO, violates safeguarding or
                  anti-harassment standards, engages in unlawful conduct, or uses
                  AUSO branding without approval.
                </li>
                <li>
                  <strong>Associates:</strong> Associates may step down at any
                  time by notifying leadership in writing. AUSO may end an
                  associate role upon written notice if expectations are not met,
                  responsibilities remain unfulfilled without communication, or
                  community guidelines are breached.
                </li>
                <li>
                  <strong>Volunteers and Lead Volunteers:</strong> Volunteers
                  and Lead Volunteers may resign at any time, and we appreciate
                  at least 7 days of notice so tasks and sessions can be handed
                  over smoothly. AUSO may end or pause a volunteer or lead
                  volunteer role in cases of prolonged inactivity without notice,
                  missed commitments, failure to maintain respectful team
                  conduct, or conflict with organizational values.
                </li>
                <li>
                  <strong>Immediate Termination for Cause:</strong> AUSO reserves
                  the right to immediately terminate the involvement of any
                  Organization Partner, Associate, Volunteer, Lead Volunteer, or
                  member without prior notice in cases involving harassment,
                  hate speech, bullying, safeguarding risks to minors or
                  vulnerable members, unauthorized disclosure of private member
                  information, fraud, or unauthorized use of AUSO accounts or
                  name.
                </li>
                <li>
                  <strong>Post-Termination Obligations and Credits:</strong>{" "}
                  Upon termination or resignation, all access to AUSO internal
                  tools, administrative dashboards, email accounts, social media
                  channels, and confidential records ends immediately and must
                  be returned or relinquished. Published articles or past
                  contributions that were properly attributed may remain credited
                  to the author unless the contributor requests removal or
                  removal is required due to misconduct. Termination does not
                  entitle any party to financial compensation unless a separate
                  written agreement states otherwise.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                7. Disclaimer of Warranties
              </h2>
              <p>
                This website and its content are provided on an &ldquo;as
                is&rdquo; and &ldquo;as available&rdquo; basis without
                warranties of any kind, whether express or implied, including
                accuracy, completeness, or uninterrupted availability.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                8. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, Autoimmune
                Support Club (AUSO) (formerly AISC), its founders, volunteers,
                and contributors shall not be liable for any indirect,
                incidental, consequential, or special damages arising out of or
                related to your use of this website or reliance on any
                informational content provided here.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                9. Changes and Governing Principles
              </h2>
              <p>
                We may revise these Terms &amp; Conditions at any time by
                updating this page. Continued use of the website after changes
                are posted constitutes acceptance of the revised terms. Where a
                dispute cannot be resolved informally, it will be governed by
                applicable mandatory consumer and civil laws without limiting
                non-waivable rights in your jurisdiction.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-foreground">
                10. Contact
              </h2>
              <p>
                If you have questions about these Terms &amp; Conditions, please
                write to{" "}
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
                .
              </p>
            </section>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
