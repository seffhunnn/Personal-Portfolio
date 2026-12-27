export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export const siteConfig = {
  name: "Mohd Saif Ansari",
  shortName: "Saif",
  role: "SOFTWARE DEVELOPER / CSE '27",
  location: "India",
  email: "mohdsaifansari8888@gmail.com",
  github: "https://github.com/seffhunnn",
  linkedin: "https://www.linkedin.com/in/seffhunnn/",
  leetcode: "https://leetcode.com/u/seffhunnn/",
  codechef: "https://www.codechef.com/users/seffhunnn",
  discord: "https://discord.com/users/seffhunnn",
  steam: "https://steamcommunity.com/id/mylurf/",
  resumeUrl:
    "https://drive.google.com/uc?export=download&id=1E-7iLORxoHsuBpfIM71EXj6Jhs6kZraF",
  availability:
    "CSE Undergrad '27 — Software Developer & Open Source Contributor.",
  hero: {
    eyebrow: "SOFTWARE DEVELOPER · OPEN SOURCE",
    titleLine1: "Mohd Saif",
    titleLine2: "Ansari",
    description:
      "I am a Software Developer & Open-Source contributer who always look for better ways of finding solutions.",
    primaryCta: { label: "Selected Work", href: "/projects" },
    secondaryCta: { label: "About Me", href: "/about" },
    motto: ["CODE", "BUILD", "TEST", "LEARN"],
    portrait: "/images/saif-profile.jpg",
    portraitAlt: "Portrait of Mohd Saif Ansari",
    secondaryPhoto: "/images/saif-ai-sharp.jpg",
    secondaryPhotoAlt: "Mohd Saif Ansari outside the Artificial Intelligence campus building",
    fanPhotos: [
      {
        src: "/images/saif-cafe-green.jpg",
        alt: "Mohd Saif Ansari candid portrait at a cafe",
        objectPosition: "50% 30%",
      },
      {
        src: "/images/saif-evening.jpg",
        alt: "Mohd Saif Ansari in a leather jacket",
        objectPosition: "50% 25%",
      },
      {
        src: "/images/saif-profile.jpg",
        alt: "Portrait of Mohd Saif Ansari",
        objectPosition: "50% 20%",
      },
      {
        src: "/images/saif-ai-sharp.jpg",
        alt: "Mohd Saif Ansari outside the Artificial Intelligence campus building",
        objectPosition: "50% 65%",
      },
      {
        src: "/images/IMG_20261227_154328.jpg",
        alt: "Mohd Saif Ansari side profile portrait overlooking hills and a river",
        objectPosition: "50% 45%",
      },
    ],
  },
  homeAbout: {
    text: "I am an undergrad in Computer Science with hands on experience in Software Development, User Acceptance Testing and Open Source Programs.",
    ctaLabel: "Read More",
    image: "/images/IMG_20260516_012641647.jpg",
    imageAlt: "Mohd Saif Ansari coding desk setup with dual displays and posters",
  },
  homeContact: {
    headingLine1: "Connect with me",
    headingLine2: "and let’s start a",
    headingAccent: "Conversation.",
    description:
      "Always open to meaningful connections, interesting conversation and exciting opportunities.",
    ctaLabel: "Get in Touch",
    panorama: "/images/contact-mountains.jpg",
    panoramaAlt: "Layered monochrome misty mountain ridges",
  },
  nav: [
    { label: "Home", href: "/", index: "01" },
    { label: "About", href: "/about", index: "02" },
    { label: "Experience", href: "/experience", index: "03" },
    { label: "My Work", href: "/projects", index: "04" },
    { label: "Recognition", href: "/certifications", index: "05" },
    { label: "Contact", href: "/contact", index: "06" },
  ] satisfies NavItem[],
};
