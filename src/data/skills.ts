import {
  FaCode,
  FaDatabase,
  FaPalette,
  FaGlobe,
  FaUsers,
  FaLightbulb,
  FaCommentDots,
  FaSyncAlt,
} from "react-icons/fa";
type SkillIcon = React.ComponentType<{ size?: number; color?: string }>;

type SkillItem = {
  name: string;
  imageUrl: string;
};

type SkillBlock = {
  title: string;
  icon: SkillIcon;
  items: SkillItem[];
};

export const skillBlocks: SkillBlock[] = [
  {
    title: "Frontend",
    icon: FaCode,
    items: [
      {
        name: "React",
        imageUrl: "/skills/react.svg",
      },
      {
        name: "TypeScript",
        imageUrl: "/skills/typescript-icon.svg",
      },
      {
        name: "CSS",
        imageUrl: "/skills/css.svg",
      },
      {
        name: "Sass",
        imageUrl: "/skills/sass.svg",
      },
      {
        name: "Bootstrap",
        imageUrl: "/skills/bootstrap.svg",
      },
      {
        name: "Tailwind CSS",
        imageUrl: "/skills/tailwind-icon.svg",
      },
    ],
  },
  {
    title: "Backend",
    icon: FaDatabase,
    items: [
      {
        name: "Python",
        imageUrl: "/skills/python.svg",
      },
      {
        name: "Node.js",
        imageUrl: "/skills/nodejs-icon.svg",
      },
      {
        name: "PHP",
        imageUrl: "/skills/php.svg",
      },
      {
        name: "Laravel",
        imageUrl: "/skills/laravel.svg",
      },
      {
        name: "Flask",
        imageUrl: "/skills/flask.svg",
      },
      {
        name: "MySQL",
        imageUrl: "/skills/mysql-icon.svg",
      },
      {
        name: "Postman",
        imageUrl: "/skills/postman-icon.svg",
      },
      {
        name: "AWS",
        imageUrl: "/skills/aws.svg",
      },
    ],
  },
  {
    title: "Design & Tools",
    icon: FaPalette,
    items: [
      {
        name: "Figma",
        imageUrl: "/skills/figma.svg",
      },
      {
        name: "Git",
        imageUrl: "/skills/git-icon.svg",
      },
      {
        name: "GitHub",
        imageUrl: "/skills/github-icon.svg",
      },
      {
        name: "Jira",
        imageUrl: "/skills/jira.svg",
      },
      {
        name: "Vercel",
        imageUrl: "/skills/vercel-icon.svg",
      },
      {
        name: "Netlify",
        imageUrl: "/skills/netlify-icon.svg",
      },
      {
        name: "Canva",
        imageUrl: "/skills/canva.svg",
      },
    ],
  },
  {
    title: "AI Tools",
    icon: FaGlobe,
    items: [
      {
        name: "Grok",
        imageUrl: "/skills/grok-icon.svg",
      },
      {
        name: "Stitch",
        imageUrl: "/skills/stitch.png",
      },
      {
        name: "Gemini",
        imageUrl: "/skills/google-gemini-icon.svg",
      },
      {
        name: "Windsurf",
        imageUrl: "/skills/windsurf-icon.svg",
      },
      {
        name: "Codex",
        imageUrl: "/skills/codex-icon.svg",
      },
      {
        name: "Deepseek",
        imageUrl: "/skills/deepseek.svg",
      },
      {
        name: "ChatGPT",
        imageUrl: "/skills/openai-icon.svg",
      },
    ],
  },
];

export const softSkills = [
  {
    title: "Team Collaboration",
    icon: FaUsers,
  },
  {
    title: "Creative Problem Solving",
    icon: FaLightbulb,
  },
  {
    title: "Effective Communication",
    icon: FaCommentDots,
  },
  {
    title: "Adaptability",
    icon: FaSyncAlt,
  },
];
