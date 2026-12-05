import fs from "fs";
import path from "path";
import { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import OrganicShape from "@/components/OrganicShapes";
import TeamAvatar from "@/components/TeamAvatar";

function getExistingPublicImage(relativePath: string): string | undefined {
  const fullPath = path.join(process.cwd(), "public", relativePath.replace(/^\//, ""));
  return fs.existsSync(fullPath) ? relativePath : undefined;
}

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founders, volunteers, and early contributors behind Autoimmune Support Club (AUSO) (formerly AISC).",
};

const showPlaceholderSlots = false; // Hidden for launch: set to true or add real members below when ready

const coreVolunteers = [
  {
    name: "Prithvi Raj",
    role: "Design Lead",
    image: "/team/prithvi.jpg",
  },
  {
    name: "Sruthinaya Baskaran",
    role: "Article and Content Lead",
    image: "/team/Sruthinaya_B.webp",
    linkedin: "https://www.linkedin.com/in/sruthinaya-baskaran-418143323",
  },
  {
    name: "Shaarav",
    role: "Human Resources (HR)",
    image: "/team/Shaarav.webp",
    linkedin: "https://www.linkedin.com/in/shaarav-shaarav-86a065376/",
  },
    {
    name: "Prana P.P",
    role: "Article and Content Volunteer",
    image: "/team/prana.webp",
    linkedin: "https://www.linkedin.com/",
  },
];

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <PageTransition>
      <main className="min-h-screen pt-28 pb-20 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/3 opacity-40">
          <OrganicShape variant="blob" color="rgba(215, 154, 125, 0.4)" />
        </div>
        <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/3 opacity-30">
          <OrganicShape variant="heart" color="rgba(207, 185, 168, 0.5)" />
        </div>

        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h1 className="font-serif text-4xl md:text-5xl mb-4 text-foreground">
              Our Team
            </h1>
            <p className="text-base md:text-lg text-foreground-light/80 leading-relaxed font-light">
              We are a dedicated group of volunteers and advocates making sure no
              one has to deal with autoimmune disease alone.
            </p>
          </div>

          {/* Founders Section (compact) */}
          <section className="mb-20">
            <h2 className="font-serif text-2xl md:text-3xl text-center mb-10 text-foreground">
              Founders
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-3xl mx-auto">
              {/* Founder 1 */}
              <div className="flex flex-col items-center">
                <TeamAvatar
                  src={getExistingPublicImage("/team/angel.webp")}
                  alt="Angel P."
                  placeholderText="angel.webp"
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 mb-3 sm:mb-4"
                />
                <h3 className="font-serif text-xl mb-1 text-foreground">
                  Angel P.
                </h3>
                <p className="text-blush text-sm font-medium mb-2">Co-Founder</p>

                <div className="flex items-center gap-3.5 mb-3">
                  <a
                    href="mailto:angel.art.des@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground-light/60 hover:text-blush transition-colors"
                    title="Email"
                    aria-label="Email Angel P."
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com/in/angelp-online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground-light/60 hover:text-blush transition-colors"
                    title="LinkedIn"
                    aria-label="Angel P. LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href="https://instagram.com/rightangeled"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground-light/60 hover:text-blush transition-colors"
                    title="Instagram"
                    aria-label="Angel P. Instagram"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                </div>

                <p className="text-center text-foreground-light/70 text-xs md:text-sm leading-relaxed max-w-xs">
                  Driven by personal experience with chronic illness to create
                  the space they wished they had.
                </p>
              </div>

              {/* Founder 2 */}
              <div className="flex flex-col items-center">
                <TeamAvatar
                  src={getExistingPublicImage("/team/abdul.webp")}
                  alt="Abdul Aleem Jaseer"
                  placeholderText="abdul.webp"
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 mb-3 sm:mb-4"
                />
                <h3 className="font-serif text-xl mb-1 text-foreground">
                  Abdul Aleem Jaseer
                </h3>
                <p className="text-blush text-sm font-medium mb-3">Co-Founder</p>
                <p className="text-center text-foreground-light/70 text-xs md:text-sm leading-relaxed max-w-xs">
                  Passionate about community building and mental health advocacy
                  for invisible illnesses.
                </p>
              </div>
            </div>
          </section>

          {/* Volunteers Section */}
          <section className="mb-28">
            <h2 className="font-serif text-3xl md:text-4xl text-center mb-14 text-foreground">
              Core Volunteers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {coreVolunteers.map((volunteer) => (
                <div key={volunteer.name} className="flex flex-col items-center">
                  <TeamAvatar
                    src={volunteer.image}
                    alt={volunteer.name}
                    className="w-32 h-32 md:w-40 md:h-40 mb-4"
                  />
                  <h3 className="font-serif text-lg mb-1 text-foreground text-center">
                    {volunteer.name}
                  </h3>
                  <p className="text-blush/80 text-xs font-medium text-center mb-2">
                    {volunteer.role}
                  </p>
                  {volunteer.linkedin && (
                    <a
                      href={volunteer.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground-light/60 hover:text-blush transition-colors"
                      title={`${volunteer.name} on LinkedIn`}
                      aria-label={`${volunteer.name} LinkedIn`}
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                </div>
              ))}

              {/* Placeholder volunteer slots (hidden while showPlaceholderSlots is false) */}
              {showPlaceholderSlots &&
                [2, 3, 4, 5, 6, 7, 8].map((item) => (
                  <div key={item} className="flex flex-col items-center">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-foreground-light/10 mb-4 flex items-center justify-center">
                      <span className="text-foreground-light/40 text-xs text-center px-2">
                        Volunteer Pic
                      </span>
                    </div>
                    <h3 className="font-serif text-lg mb-1 text-foreground">
                      Volunteer {item}
                    </h3>
                    <p className="text-blush/80 text-xs font-medium text-center">
                      Community Role
                    </p>
                  </div>
                ))}
            </div>
          </section>

          {/* Early Contributors / Past Volunteers Section (hidden while showPlaceholderSlots is false) */}
          {showPlaceholderSlots && (
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="font-serif text-2xl md:text-3xl mb-4 text-foreground">
                  Early Contributors &amp; Past Volunteers
                </h2>
                <p className="text-foreground-light/60 text-sm max-w-2xl mx-auto">
                  We are grateful to everyone who helped build this community
                  from the ground up and supported our mission along the way.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                  <div
                    key={item}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-foreground-light/10 mb-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <span className="text-foreground-light/30 text-[10px] text-center leading-tight">
                        Pic
                      </span>
                    </div>
                    <span className="text-xs text-foreground-light/80 group-hover:text-blush transition-colors">
                      Name {item}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </PageTransition>
  );
}
