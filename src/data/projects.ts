export type ProjectTone = "ochre" | "blue" | "sage" | "terracotta" | "blush";

export interface ProjectGradient {
  base: string;
  glowA: string;
  glowB: string;
}

export interface Project {
  slug: string;
  title: string;
  homeTitle?: string;
  coverTitle: string;
  coverLines: string[];
  coverLabel: string;
  gradient: ProjectGradient;
  shortDescription: string;
  description: string;
  year: string;
  category: "Web" | "AI / ML" | "Extension";
  tone: ProjectTone;
  featured: boolean;
  image: string;
  imageAlt: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "my-prompt-sucks",
    title: "My Prompt Sucks",
    coverTitle: "My Prompt Sucks",
    coverLines: ["My Prompt", "Sucks"],
    coverLabel: "Chrome Extension",
    gradient: {
      // Deep obsidian + diagonal golden-yellow & burnt-rust light leaks
      base: "linear-gradient(125deg, #0b0603 0%, #1d0c04 38%, #0c0703 65%, #160a03 100%)",
      glowA:
        "radial-gradient(ellipse 64% 82% at 96% 6%, rgba(236, 224, 58, 0.96) 0%, rgba(196, 146, 18, 0.62) 32%, rgba(92, 30, 8, 0.32) 60%, transparent 78%)",
      glowB:
        "radial-gradient(ellipse 68% 76% at 6% 96%, rgba(224, 198, 36, 0.92) 0%, rgba(146, 62, 16, 0.56) 36%, rgba(52, 16, 6, 0.28) 64%, transparent 80%)",
    },
    shortDescription:
      "Minimal Chrome extension optimizing AI prompts inline with Gemini API.",
    description:
      "A minimal Chrome extension that optimizes poorly structured AI prompts inline using the Gemini API and a keyboard shortcut.",
    year: "2025",
    category: "Extension",
    tone: "ochre",
    featured: true,
    image: "/projects/myPromptSucks.jpeg",
    imageAlt: "My Prompt Sucks Chrome extension preview",
    techStack: ["Chrome Extension", "Gemini API", "JavaScript", "Manifest V3"],
    highlights: [
      "Optimizes poorly structured AI prompts inline via a keyboard shortcut",
      "Built on Manifest V3 using the Gemini API",
      "Minimal workflow with live web landing page",
    ],
    githubUrl: "https://github.com/seffhunnn/my-prompt-sucks",
    liveUrl: "https://mypromptsucks.vercel.app/",
    liveLabel: "Download",
  },
  {
    slug: "ai-crop-disease-detection",
    title: "AI Crop Disease Detection",
    coverTitle: "Crop Disease Detection",
    coverLines: ["Crop Disease", "Detection"],
    coverLabel: "Machine Learning",
    gradient: {
      // Deep velvet forest-black + misty pale sage & emerald light sweep
      base: "linear-gradient(132deg, #08120e 0%, #0d2118 48%, #040a07 100%)",
      glowA:
        "radial-gradient(ellipse 76% 108% at 18% 72%, rgba(212, 226, 208, 0.88) 0%, rgba(114, 156, 128, 0.58) 32%, rgba(26, 62, 46, 0.3) 58%, transparent 76%)",
      glowB:
        "radial-gradient(ellipse 58% 68% at 92% 16%, rgba(84, 138, 112, 0.45) 0%, transparent 66%)",
    },
    shortDescription:
      "AI-powered web app detecting rice and pulse crop diseases via images.",
    description:
      "An AI-powered web app for detecting rice and pulse crop diseases through image analysis.",
    year: "2026",
    category: "AI / ML",
    tone: "sage",
    featured: true,
    image: "/projects/cropdisease.png",
    imageAlt: "AI Crop Disease Detection application preview",
    techStack: ["PyTorch", "Python", "Streamlit", "CNN", "Machine Learning"],
    highlights: [
      "Automated disease detection for rice and pulse crops from leaf imagery",
      "Developed during Infosys Springboard 6.0 internship (Nov 2025 – Jan 2026)",
      "Integrated CNN model into a Streamlit web interface",
    ],
    githubUrl:
      "https://github.com/Springboard-Internship-2025/AI-Driven-Web-Application-for-Automated-Disease-Detection-in-Rice-and-Pulse-Crops_Nov_Batch-6_2025/tree/Mohd-Saif-Ansari",
  },
  {
    slug: "adaptive-multimodal-scam-detection",
    title: "Adaptive Multimodal Scam Detection & Intelligence System",
    homeTitle: "Adaptive Multimodal for Scam Detection",
    coverTitle: "Adaptive Multimodal Scam Detection",
    coverLines: ["Adaptive Multimodal", "Scam Detection"],
    coverLabel: "Multimodal AI / ML",
    gradient: {
      base: "linear-gradient(132deg, #141824 0%, #111622 52%, #0e121c 100%)",
      glowA:
        "radial-gradient(ellipse 68% 82% at 86% 22%, rgba(111, 140, 176, 0.24) 0%, transparent 72%)",
      glowB:
        "radial-gradient(ellipse 60% 76% at 14% 86%, rgba(148, 120, 102, 0.18) 0%, transparent 72%)",
    },
    shortDescription:
      "Voice-scam detector fusing audio, ASR, and NLP via FastAPI & PyTorch.",
    description:
      "Multimodal FastAPI and PyTorch system scoring call audio and transcripts for voice phishing with Adaptive Reliability Fusion.",
    year: "2026",
    category: "AI / ML",
    tone: "blue",
    featured: true,
    image: "/projects/thumb-scam-detection.jpg",
    imageAlt: "Adaptive Multimodal Scam Detection system cover",
    techStack: ["Python", "FastAPI", "PyTorch", "DistilBERT", "Whisper ASR"],
    highlights: [
      "Multimodal pipeline combining AudioScamCNN, faster-whisper ASR, and DistilBERT",
      "Adaptive Reliability Fusion (12-D) with signal quality and Mahalanobis OOD checks",
      "Supports audio-only, transcript-only, and joint multimodal scoring via /api/analyze",
    ],
    githubUrl:
      "https://github.com/seffhunnn/Adaptive-Multimodal-Scam-Detection-and-Intelligence-System",
  },
  {
    slug: "fragverse",
    title: "FragVerse Wallpaper App",
    coverTitle: "FragVerse",
    coverLines: ["FragVerse", "Wallpapers"],
    coverLabel: "Web Platform",
    gradient: {
      // Abyssal charcoal-teal + sweeping luminous pale seafoam arc
      base: "linear-gradient(138deg, #0b1918 0%, #061010 52%, #050b0b 100%)",
      glowA:
        "radial-gradient(ellipse 72% 118% at 14% 28%, rgba(226, 236, 233, 0.95) 0%, rgba(154, 184, 178, 0.72) 28%, rgba(34, 62, 60, 0.36) 54%, transparent 72%)",
      glowB:
        "radial-gradient(ellipse 46% 86% at 88% 80%, rgba(6, 15, 16, 0.98) 0%, rgba(8, 22, 22, 0.7) 58%, transparent 85%)",
    },
    shortDescription:
      "Wallpaper platform for vibe based collections, curated drops & uploads.",
    description:
      "A wallpaper platform to discover vibe based collections, curated drops, and exclusive FragVerse uploads.",
    year: "2025",
    category: "Web",
    tone: "blue",
    featured: false,
    image: "/projects/fragverse.png",
    imageAlt: "FragVerse Wallpaper App screenshot",
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "Cloudinary",
      "Firebase",
    ],
    highlights: [
      "Discover vibe based collections and curated wallpaper drops",
      "Supports exclusive FragVerse uploads with Supabase, Cloudinary & Firebase",
      "Built with React, Vite, and Tailwind CSS",
    ],
    githubUrl: "https://github.com/seffhunnn/frag-verse-wallpaper-app",
    liveUrl: "https://fragverse.vercel.app/",
  },
  {
    slug: "queryo-docs",
    title: "Queryo Docs-AI PDF Assistant",
    coverTitle: "Queryo Docs",
    coverLines: ["Queryo", "Docs"],
    coverLabel: "RAG · Local LLM",
    gradient: {
      // Deep espresso obsidian + coral-vermilion & champagne light leaks
      base: "linear-gradient(128deg, #0e0605 0%, #1c0906 46%, #070303 100%)",
      glowA:
        "radial-gradient(ellipse 68% 92% at 92% 18%, rgba(238, 122, 88, 0.86) 0%, rgba(164, 52, 32, 0.52) 34%, transparent 70%)",
      glowB:
        "radial-gradient(ellipse 66% 78% at 10% 88%, rgba(242, 200, 174, 0.72) 0%, rgba(124, 38, 22, 0.42) 38%, transparent 72%)",
    },
    shortDescription:
      "RAG-based AI system for querying PDF documents with semantic search.",
    description:
      "A RAG-based AI system for querying PDF documents with semantic search and context-aware answers.",
    year: "2025",
    category: "AI / ML",
    tone: "terracotta",
    featured: false,
    image: "/projects/queryodocs.png",
    imageAlt: "Queryo Docs AI PDF Assistant screenshot",
    techStack: ["Python", "LangChain", "PyTorch", "TinyLlama", "RAG"],
    highlights: [
      "Retrieval-Augmented Generation pipeline for PDF document querying",
      "Semantic search with context-aware answers",
      "Powered by Python, LangChain, PyTorch, and TinyLlama",
    ],
    githubUrl: "https://github.com/seffhunnn/rag-pdf-chatbot",
  },
  {
    slug: "skill-bee",
    title: "Skill-Bee (Front-end)",
    coverTitle: "Skill-Bee",
    coverLines: ["Skill-Bee", "Front-end"],
    coverLabel: "Front-end Platform",
    gradient: {
      // Stark ink-black + sculptural alabaster/silver diagonal arc
      base: "linear-gradient(135deg, #060607 0%, #09090b 55%, #040405 100%)",
      glowA:
        "radial-gradient(ellipse 62% 112% at 78% 48%, rgba(240, 238, 232, 0.92) 0%, rgba(182, 178, 170, 0.48) 26%, rgba(44, 44, 46, 0.18) 48%, transparent 66%)",
      glowB:
        "radial-gradient(ellipse 52% 96% at 54% 48%, rgba(6, 6, 8, 0.96) 0%, rgba(6, 6, 8, 0.7) 52%, transparent 78%)",
    },
    shortDescription:
      "Responsive tool-rental platform for students and creators.",
    description:
      "A responsive tool-rental platform that helps students and creators access equipment affordably.",
    year: "2025",
    category: "Web",
    tone: "blush",
    featured: false,
    image: "/projects/skillbee.png",
    imageAlt: "Skill-Bee front-end website screenshot",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Responsive interface for discovering and renting equipment affordably",
      "Designed specifically for students and creators",
      "Clean front-end implementation built with HTML5, CSS3, and JavaScript",
    ],
    githubUrl: "https://github.com/seffhunnn/Skill-Bee",
    liveUrl: "https://skillrentbee.netlify.app/",
  },
  {
    slug: "reel-sync",
    title: "Reel-Sync",
    coverTitle: "Reel-Sync",
    coverLines: ["Reel-Sync"],
    coverLabel: "Chrome Extension",
    gradient: {
      base: "linear-gradient(132deg, #16171e 0%, #1c171b 52%, #111218 100%)",
      glowA:
        "radial-gradient(ellipse 68% 82% at 16% 84%, rgba(210, 122, 110, 0.24) 0%, transparent 72%)",
      glowB:
        "radial-gradient(ellipse 60% 76% at 86% 18%, rgba(139, 120, 142, 0.2) 0%, transparent 72%)",
    },
    shortDescription:
      "Chrome Manifest V3 extension adding native playback controls and shortcuts to Instagram.",
    description:
      "A lightweight Chrome Manifest V3 extension that adds seek scrubbing, volume and speed memory, A-B section looping, auto-scroll, and keyboard shortcuts directly to Instagram on desktop.",
    year: "2026",
    category: "Extension",
    tone: "terracotta",
    featured: false,
    image: "/projects/thumb-reel-sync.jpg",
    imageAlt: "Reel-Sync Chrome extension cover",
    techStack: ["Chrome Extension", "Manifest V3", "JavaScript", "HTML5", "CSS3"],
    highlights: [
      "Seek bar, fullscreen, volume/speed memory, and A-B section looping across Reels & Stories",
      "Auto-scroll for Reels, progressive HD mode, and draggable on-page quick menu",
      "Built with Chrome Manifest V3, JavaScript, HTML5, and CSS3",
    ],
    githubUrl: "https://github.com/seffhunnn/Reel-Sync",
  },
];
