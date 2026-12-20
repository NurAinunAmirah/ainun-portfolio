
import elysianArticle from "../articles/elysian.md?raw";
import badarArticle from "../articles/badar.md?raw";

export type ProjectSection = {
  id: string;
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  author: string;
  date: string;
  type: string;
  cover: string;
  article: string;
  sections: ProjectSection[];
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "elysian",
    name: "ELYSIAN: Building a Local AI Assistant",
    category: "AI ENGINEERING / PERSONAL PROJECT",
    subtitle:
      "A personal engineering journey into local language models, fine-tuning, backend integration and voice interaction.",
    author: "AINUN AMIRAH",
    date: "NOVEMBER — DECEMBER 2026",
    type: "PERSONAL ENGINEERING PROJECT",
    cover: "/images/elysian-cover.jpg",
    article: elysianArticle,
    sections: [
      { id: "introduction", label: "Introduction" },
      { id: "initial-idea", label: "01. The Initial Idea" },
      { id: "hardware", label: "02. Hardware Limitations" },
      { id: "dataset", label: "03. Training Dataset" },
      { id: "fine-tuning", label: "04. Fine-Tuning" },
      { id: "evaluation", label: "05. Evaluation" },
      { id: "architecture", label: "06. Architecture" },
      { id: "voice", label: "07. Voice Integration" },
      { id: "challenges", label: "08. Challenges" },
      { id: "lessons", label: "09. Lessons Learned" },
      { id: "outcome", label: "10. Project Outcome" },
    ],
  },
  {
    slug: "badar",
    name: "BADAR",
    category: "CYBERSECURITY / DATA INTELLIGENCE",
    subtitle:
      "Behavioral Analytics for Digital Attack Research.",
    author: "AINUN AMIRAH",
    date: "IN DEVELOPMENT",
    type: "PERSONAL ENGINEERING PROJECT",
    cover: "/images/badar-cover.jpg",
    article: badarArticle,
    sections: [],
  },
];
