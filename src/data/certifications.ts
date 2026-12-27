export interface Certification {
  id: string;
  issuer: string;
  title: string;
  year: string;
  period: string;
  credentialId?: string;
  brandMark: "azure" | "guvi" | "letsupgrade" | "course" | "achievement";
  tone: "sage" | "blue" | "terracotta";
  summary: string;
  skills: string[];
  previewImage: string;
  verifyUrl: string;
}

export const certifications: Certification[] = [
  {
    id: "gssoc-2026",
    issuer: "GirlScript Foundation",
    title: "Certificate of Participation",
    year: "2026",
    period: "May 2026 – Aug 2026",
    credentialId: "GSSoC 2026",
    brandMark: "letsupgrade",
    tone: "sage",
    summary:
      "Certificate of Participation awarded by GirlScript Foundation for contributing to real-world open-source projects during GirlScript Summer of Code 2026.",
    skills: ["Open Source", "GitHub", "Bug Fixes", "UI/UX"],
    previewImage: "/certificates/certificate-1.png",
    verifyUrl: "/certificates/certificate-1.pdf",
  },
  {
    id: "infosys-springboard-6.0",
    issuer: "Infosys Springboard",
    title: "Certificate of Completion",
    year: "2026",
    period: "Nov 2025 – Jan 2026",
    credentialId: "Springboard 6.0",
    brandMark: "azure",
    tone: "blue",
    summary:
      "Certificate of Completion for the Infosys Springboard 6.0 internship, building an AI-based crop disease identification platform for rice and pulses.",
    skills: ["PyTorch", "TensorFlow", "CNN", "Python"],
    previewImage: "/certificates/certificate-2.png",
    verifyUrl: "/certificates/certificate-2.pdf",
  },
  {
    id: "ibm-skillsbuild-pbl",
    issuer: "IBM SkillsBuild",
    title: "Certificate of Project Based Learning",
    year: "2025",
    period: "Jul 2025 – Aug 2025",
    credentialId: "PBL 2025",
    brandMark: "guvi",
    tone: "terracotta",
    summary:
      "Certificate of Project Based Learning issued by IBM SkillsBuild for collaborative frontend web development and project pitching.",
    skills: ["Web Development", "Frontend", "Teamwork"],
    previewImage: "/certificates/certificate-3.png",
    verifyUrl: "/certificates/certificate-3.pdf",
  },
];

export interface Achievement {
  year: string;
  title: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    year: "2026",
    title: "GirlScript Summer of Code 2026 Contributor",
    detail:
      "Contributed bug fixes, UI/UX refinements, and new features alongside developers on real-world open-source projects.",
  },
  {
    year: "2026",
    title: "Infosys Springboard 6.0 Internship",
    detail:
      "Completed end-to-end dataset preparation, CNN training, evaluation, and Streamlit integration for rice and pulse crop disease detection.",
  },
  {
    year: "2024",
    title: "User Acceptance Tester — Nothing Technology Limited",
    detail:
      "Conducted UAT on consumer devices and software to document bugs and improve product stability, usability, and quality.",
  },
];
