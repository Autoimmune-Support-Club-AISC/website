export interface NetworkLink {
  label: string;
  href: string;
  type: "website" | "discord" | "instagram" | "linkedin" | "other";
}

export interface NetworkOrganization {
  id: string;
  name: string;
  type: string;
  logo: string;
  description: string;
  links: NetworkLink[];
}

export interface NetworkCategory {
  id: string;
  title: string;
  subtitle: string;
  organizations: NetworkOrganization[];
}

export const networkCategories: NetworkCategory[] = [
  {
    id: "student-youth-research",
    title: "Student, Teen, Youth & Research Organizations",
    subtitle:
      "Student-led initiatives, youth communities, and research collectives building supportive spaces alongside AISC.",
    organizations: [
      {
        id: "stusil",
        name: "Stusil",
        type: "Student Organization",
        logo: "/network/stusil-logo.jpg",
        description:
          "Stusil is an international student-led initiative founded in India, with team members and collaborators across countries. They host online student meetups, project showcases, and community discussions where young people connect, exchange opportunities, and collaborate on social-impact initiatives.",
        links: [
          {
            label: "Website",
            href: "https://www.stusil.online/",
            type: "website",
          },
          {
            label: "Discord",
            href: "https://discord.gg/J4ferA6aS",
            type: "discord",
          },
        ],
      },
    ],
  },
  {
    id: "hospital-ngo-health",
    title: "Hospitals, NGOs & Health Organizations",
    subtitle:
      "Hospitals, nonprofits, and chronic illness advocacy organizations working together to expand care and awareness.",
    organizations: [],
  },
];
