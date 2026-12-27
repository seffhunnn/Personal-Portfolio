export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  type: "Part-time" | "Internship" | "Open Source";
  period: string;
  location: string;
  shortSummary: string;
  details: string[];
  technologies: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: "software-tester",
    role: "Software Tester",
    organization: "Nothing Technology Limited",
    type: "Part-time",
    period: "October 2024 – Present",
    location: "Remote",
    shortSummary:
      "User Acceptance Testing (UAT) on consumer devices and software.",
    details: [
      "Identified and documented bugs while providing actionable feedback to improve product stability, usability, and software quality.",
    ],
    technologies: [
      "User Acceptance Testing",
      "Quality Assurance",
      "Bug Reporting",
      "Performance Testing",
      "Usability Testing",
    ],
  },
  {
    id: "gssoc-2026",
    role: "Contributor",
    organization: "GirlScript Summer of Code 2026",
    type: "Open Source",
    period: "May 2026 – August 2026",
    location: "GitHub",
    shortSummary:
      "Contributed bug fixes, UI/UX improvements, and features to open-source projects.",
    details: [
      "Focused on making applications more reliable, accessible, and user-friendly alongside fellow contributors.",
    ],
    technologies: ["Open Source", "GSSoC", "GitHub", "UI/UX", "Bug Fixes"],
  },
  {
    id: "infosys-springboard",
    role: "Machine Learning Intern",
    organization: "Infosys Springboard",
    type: "Internship",
    period: "November 2025 – January 2026",
    location: "Remote",
    shortSummary:
      "Developed an AI-based crop disease identification platform for rice and pulses.",
    details: [
      "Handled dataset preparation alongside CNN model training and evaluation.",
      "Integrated the trained model into a user-friendly interface.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "CNN",
      "Data Preprocessing",
    ],
  },
  {
    id: "ibm-skillsbuild",
    role: "Web Development Intern",
    organization: "IBM SkillsBuild",
    type: "Internship",
    period: "July 2025 – August 2025",
    location: "Remote",
    shortSummary:
      "Built and pitched a team frontend project through IBM SkillsBuild.",
    details: [
      "Focused on frontend development and creating a simple, user-friendly interface.",
    ],
    technologies: [
      "Front-end Development",
      "Web Development",
      "User-Friendly Interfaces",
      "Teamwork",
    ],
  },
  {
    id: "open-source-ecosystem",
    role: "Open Source Contributor",
    organization: "Open Source Ecosystem",
    type: "Open Source",
    period: "Ongoing",
    location: "GitHub",
    shortSummary:
      "Improved performance, accessibility, and UX across open-source projects.",
    details: [
      "Fixed UI and configuration issues while optimizing existing features across desktop and mobile.",
    ],
    technologies: [
      "Open Source",
      "GitHub",
      "Performance",
      "Accessibility",
      "UI/UX",
    ],
  },
];
