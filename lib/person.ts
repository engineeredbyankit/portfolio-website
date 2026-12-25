import { profile, site, skills } from "@/lib/content";

/** Me, for the structured data on the home and about pages. */
export const person = {
  "@type": "Person",
  "@id": `${site.url}#ankit`,
  name: profile.name,
  jobTitle: profile.jobTitle,
  description: site.description,
  url: site.url,
  image: `${site.url}headshot.webp`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Institute of Technology, Patna" },
  knowsAbout: skills.flatMap((group) => group.items),
  sameAs: [profile.linkedin, profile.github],
};
