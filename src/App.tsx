import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaBars,
  FaTimes,
  FaDownload,
  FaStar,
  FaCode,
  FaDatabase,
  FaPalette,
  FaGlobe,
  FaUsers,
  FaLightbulb,
  FaCommentDots,
  FaSyncAlt,
  FaCheckCircle,
} from "react-icons/fa";
import ScrollToTop from "./components/ScrollToTop";
import FloatingSocialBar from "./components/FloatingSocialBar";
import SectionDivider from "./components/SectionDivider";

type SkillIcon = React.ComponentType<{ size?: number; color?: string }>;

type SkillItem = {
  name: string;
  accent: string;
  shortLabel: string;
  imageUrl: string;
  level?: number; // 0-100 for progress bar
};

type SkillBlock = {
  title: string;
  description: string;
  icon: SkillIcon;
  items: SkillItem[];
};

const skillBlocks: SkillBlock[] = [
  {
    title: "Frontend",
    description:
      "Building fast, accessible interfaces with modern component architecture.",
    icon: FaCode,
    items: [
      {
        name: "React",
        accent: "#61dafb",
        shortLabel: "R",
        level: 90,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "TypeScript",
        accent: "#3178c6",
        shortLabel: "TS",
        level: 80,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "CSS",
        accent: "#264de4",
        shortLabel: "CSS",
        level: 95,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Sass",
        accent: "#cf649a",
        shortLabel: "S",
        level: 70,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
      },
      {
        name: "Bootstrap",
        accent: "#7952b3",
        shortLabel: "B",
        level: 85,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "Tailwind CSS",
        accent: "#38bdf8",
        shortLabel: "TW",
        level: 75,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    title: "Backend",
    description:
      "Building RESTful APIs, server-side logic, and database-driven applications.",
    icon: FaDatabase,
    items: [
      {
        name: "Python",
        accent: "#3776ab",
        shortLabel: "P",
        level: 80,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Node.js",
        accent: "#339933",
        shortLabel: "N",
        level: 85,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "PHP",
        accent: "#777bb4",
        shortLabel: "PHP",
        level: 70,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "Laravel",
        accent: "#ff2d20",
        shortLabel: "L",
        level: 75,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
      },
      {
        name: "Flask",
        accent: "#111111",
        shortLabel: "F",
        level: 78,
        imageUrl: "https://cdn.simpleicons.org/flask",
      },
      {
        name: "MySQL",
        accent: "#4479a1",
        shortLabel: "SQL",
        level: 82,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Postman",
        accent: "#ff6c37",
        shortLabel: "PM",
        level: 75,
        imageUrl: "https://cdn.simpleicons.org/postman",
      },
      {
        name: "AWS",
        accent: "#ff9900",
        shortLabel: "AWS",
        level: 65,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
      },
    ],
  },
  {
    title: "Design & Tools",
    description:
      "Crafting polished workflows from visual systems to reliable delivery.",
    icon: FaPalette,
    items: [
      {
        name: "Figma",
        accent: "#f24e1e",
        shortLabel: "Fg",
        level: 85,
        imageUrl: "https://cdn.simpleicons.org/figma",
      },
      {
        name: "Git",
        accent: "#f05032",
        shortLabel: "G",
        level: 90,
        imageUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        accent: "#181717",
        shortLabel: "GH",
        level: 88,
        imageUrl:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-tvx2BFjpYmfiIBLV25XIfVZy4KhCYFLB7w&s",
      },
      {
        name: "Jira",
        accent: "#0052cc",
        shortLabel: "J",
        level: 70,
        imageUrl: "https://cdn.simpleicons.org/jira",
      },
      {
        name: "Vercel",
        accent: "#111111",
        shortLabel: "V",
        level: 85,
        imageUrl: "https://cdn.simpleicons.org/vercel",
      },
      {
        name: "Netlify",
        accent: "#00c2cb",
        shortLabel: "N",
        level: 80,
        imageUrl:
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcBAMAAACAI8KnAAAALVBMVEX////f9PQAt7QAu7iM2dj7/v43xMKe3934/f3a8vLGz8+Mn54hwL0ANDI9xcM3IX9gAAAAUUlEQVR4AWOgHDAKoHCZFFC4zAa4uSwBKFynVBS9YeocDUhc1ko0e1fvgrF4jI2NGvbe5lA2Nj6AxkUoRjMKt0VOT5kU0B1J2EcI76MHDsUAANZSEj24Z6GKAAAAAElFTkSuQmCC",
      },
      {
        name: "Canva",
        accent: "#00c4cc",
        shortLabel: "C",
        level: 82,
        imageUrl:
          "https://images.g2crowd.com/uploads/product/image/social_landscape/social_landscape_77d7429c23569c5165fdc429d10c2644/canva.png",
      },
    ],
  },
  {
    title: "AI Tools",
    description:
      "Using modern AI copilots and studios to speed up ideation, coding, and content workflows.",
    icon: FaGlobe,
    items: [
      {
        name: "Grok",
        accent: "#111111",
        shortLabel: "X",
        level: 85,
        imageUrl:
          "https://images.seeklogo.com/logo-png/61/2/grok-logo-png_seeklogo-615650.png",
      },
      {
        name: "Stitch",
        accent: "#f97316",
        shortLabel: "S",
        level: 70,
        imageUrl:
          "https://img.toolin.ai/logos/stitch.withgoogle.com-0i1zc5.png",
      },
      {
        name: "Gemini",
        accent: "#4285f4",
        shortLabel: "G",
        level: 88,
        imageUrl: "https://cdn.simpleicons.org/google",
      },
      {
        name: "Windsurf",
        accent: "#f2f2f2",
        shortLabel: "W",
        level: 78,
        imageUrl: "https://placehold.co/64x64/0f766e/ffffff?text=W",
      },
      {
        name: "Codex",
        accent: "#111827",
        shortLabel: "CX",
        level: 75,
        imageUrl: "https://i.ytimg.com/vi/e0pQHRK6KaQ/sddefault.jpg",
      },
      {
        name: "Deepseek",
        accent: "#1d4ed8",
        shortLabel: "DS",
        level: 90,
        imageUrl: "https://cdn.simpleicons.org/deepseek",
      },
      {
        name: "ChatGPT",
        accent: "#10a37f",
        shortLabel: "AI",
        level: 92,
        imageUrl:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ChatGPT-Logo.svg/960px-ChatGPT-Logo.svg.png",
      },
    ],
  },
];

const softSkills = [
  {
    title: "Team Collaboration",
    description:
      "Thriving in cross-functional teams by fostering an environment of shared knowledge and mutual growth.",
    icon: FaUsers,
  },
  {
    title: "Creative Problem Solving",
    description:
      "Approaching complex technical challenges with innovative thinking to find efficient and scalable solutions.",
    icon: FaLightbulb,
  },
  {
    title: "Effective Communication",
    description:
      "Bridging the gap between technical details and business requirements through clear and concise dialogue.",
    icon: FaCommentDots,
  },
  {
    title: "Adaptability",
    description:
      "Quickly pivoting to new technologies and methodologies to stay ahead in the fast-evolving tech landscape.",
    icon: FaSyncAlt,
  },
];

const projects = [
  {
    id: 1,
    title: "Nissaet - Internship Platform",
    description:
      "Cambodia's premier internship discovery platform. Full-stack MERN app with real-time matching, company/student dashboards, OAuth, notifications.",
    tags: ["React", "Node.js", "MySQL", "Express"],
    category: "fullstack",
    image: "./nissaet__.png",
    demoLink: "https://vc1-nissaet.vercel.app/",
    link: "https://github.com/SOPHATSIENG/Nissaet__FInd__Internship.git",
  },
  {
    id: 1,
    title: "E-commercse Full-Stack",
    description:
      "odern, high-performance frontend template built using Vue 3 and Vite, specifically structured to pair seamlessly with a Laravel backend. It provides a clean, scalable starting point for developers looking to build robust full-stack web applications with a decoupled architecture.",
    tags: ["Vue.js", "Laravel", "MySQL","Postman",],
    category: "fullstack",
    image: "./P1.jpg",
    demoLink: "https://vc1-nissaet.vercel.app/",
    link: "https://github.com/SOPHATSIENG/Laravel-backend-fanal-laravel.git",
  },
  {
    id: 2,
    title: "PROJECT JavaScript Weather",
    description:
      "Currently developing a website weather, with a 3-member team using HTML, CSS, and JavaScript. Using LocalStorage for data management and integrating SweetAlert2, NotifyJS, and ChartJS to enhance UX. This project delivery within 2 weeks.",
    tags: ["HTML & CSS", "JavaScript", "bootstrap 5"],
    category: "frontend",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
    demoLink: "https://mapweather.vercel.app/",
    link: "https://github.com/sreyroth1/Weather-Project-C8.git",
  },
  {
    id: 3,
    title: "Inventory management System ",
    description:
      "Independently developed a system in 2 weeks using HTML, CSS, JavaScript, Flask, Python, and SQLite. Built a fully functional website for the inventory management system.",
    tags: ["Python", "Flask APIs", "HTML5 & CSS", "MySQL"],
    category: "fullstack",
    image:
      "https://cdn.ezo.io/wp-content/uploads/2023/10/What-is-Inventory-Management-Techniques-and-Benefits-.jpg",
    demoLink: "",
    link: "https://github.com/SOPHATSIENG/Inventory-Management-System.git",
  },
  {
    id: 4,
    title: "PROJECT Web Design e-commerce",
    description:
      "I have to do many projects that the school has assigned to us, and here is a web design project that I have done on the topic of E-commerce. The deadline is 4 weeks, and working individually.",
    tags: ["HTML5 & CSS", "bootstrap 5", "SASS"],
    category: "frontend",
    image: "./e-commerce.png",
    demoLink: "https://project-web-phat-h9hy.vercel.app/",
    link: "https://github.com/SOPHATSIENG/PROJECT-WEB-PHAT.git",
  },
  {
    id: 5,
    title: "PRACTIC Website",
    description:
      "Full-stack learning management system with video courses, quizzes, progress tracking.",
    tags: ["HTML5 & CSS", "bootstrap 5"],
    category: "frontend",
    image: "./1.png",
    demoLink: "https://sophat-web-0-5.vercel.app/",
    link: "https://github.com/SOPHATSIENG/SOPHAT-WEB-0.5.git",
  },
  {
    id: 6,
    title: "FIGMA Protatype ",
    description:
      "My experience working on a project using the Figma tool, prototyped the tdataline for 4 weeks, and worked as a team of 3 members.",
    tags: ["Figma"],
    category: "design",
    image: "./2.png",
    demoLink:
      "https://www.figma.com/design/weTgDWDJUDiN1AOrUdt8FZ/Untitled?node-id=39-34&p=f",
    link: "https://github.com/siengsophat/secure-chat",
  },
];

const education = [
  {
    title: "PNC. Web Development",
    school: "Passerellesnumeriques University",
    date: "2025 -  Present",
    gpa: "",
    achievements: [
      `intensive full-stack web development training, focusing on modern frameworks, database systems, and API development to build a strong foundation for my professional career.`,
    ],
  },
  {
    title: "Associate Degree",
    school: "Web Developer Associate",
    date: "2025 - 2026",
    gpa: "",
    achievements: [
      `Expanding my knowledge in cloud technologies and deployment strategies, gaining hands-on experience with AWS services and cloud architecture patterns to complement my web development skills.`,
    ],
  },
  {
    title: "High School Diploma",
    school: "kanteu 2 High School",
    date: "2022 - 2024",
    gpa: "",
    achievements: [],
  },
];

const testimonials = [
  {
    quote:
      "Sieng transformed our internship process with Nissaet. Exceptional developer!",
    author: "HR Manager, Tech Startup",
    rating: 5,
  },
  {
    quote: "Outstanding React skills and creative problem solver.",
    author: "Senior Developer",
    rating: 5,
  },
  {
    quote: "Delivered high-quality work ahead of schedule. Highly recommended.",
    author: "Project Lead",
    rating: 5,
  },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/SOPHATSIENG", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/sophat-sieng-08a238394/",
    label: "LinkedIn",
  },
  {
    icon: FaEnvelope,
    href: "mailto:sophat.sieng@student.passerellesnumeriques.org",
    label: "Email",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const imageZoom = {
  rest: { scale: 1 },
  hover: { scale: 1.08 },
};

// Particles Component
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: `hsl(${Math.random() * 60 + 15}, 70%, 60%)`,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return <canvas ref={canvasRef} id="particles-canvas" />;
}

function DynamicBackground() {
  return (
    <div className="dynamic-background" aria-hidden>
      <div className="dynamic-noise" />
      <motion.div
        className="dynamic-orb orb-a"
        animate={{
          x: [0, 180, -40, 0],
          y: [0, -120, 60, 0],
          scale: [1, 1.25, 0.92, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="dynamic-orb orb-b"
        animate={{
          x: [0, -140, 90, 0],
          y: [0, 110, -80, 0],
          scale: [1, 1.18, 0.88, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
      <motion.div
        className="dynamic-orb orb-c"
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -90, 40, 0],
          scale: [1, 1.12, 0.9, 1],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.8,
        }}
      />
      <motion.div
        className="dynamic-beam"
        animate={{ rotate: [8, 18, 8], x: ["-8%", "4%", "-8%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="dynamic-beam beam-two"
        animate={{ rotate: [-12, -20, -12], x: ["8%", "-3%", "8%"] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </div>
  );
}

// Components
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = window.scrollY + 130;
      let current = "hero";
      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) current = item.id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      style={{
        position: "fixed",
        top: "1rem",
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 1rem",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.65rem 0.85rem",
          borderRadius: "999px",
          background: scrolled
            ? "rgba(8, 12, 22, 0.8)"
            : "rgba(8, 12, 22, 0.58)",
          border: scrolled
            ? "1px solid rgba(0, 217, 255, 0.25)"
            : "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: scrolled
            ? "0 18px 60px rgba(0, 0, 0, 0.45)"
            : "0 10px 35px rgba(0, 0, 0, 0.32)",
          backdropFilter: "blur(18px)",
        }}
      >
        <motion.a
          href="#hero"
          whileHover={{ scale: 1.04 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.7rem",
            padding: "0.4rem 0.9rem 0.4rem 0.4rem",
            borderRadius: "999px",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <span
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: "0.8rem",
              fontWeight: 800,
              color: "#041016",
              background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
            }}
          >
            SS
          </span>
          <span
            style={{
              fontSize: "0.88rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#f0f0f5",
              fontWeight: 700,
            }}
          >
            Sieng Sophat
          </span>
        </motion.a>

        <div
          style={{
            display: "flex",
            gap: "0.35rem",
            alignItems: "center",
            background: "rgba(7, 11, 20, 0.76)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "999px",
            padding: "0.35rem",
          }}
          className="desktop-nav"
        >
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              whileHover={{ y: -1 }}
              style={{
                color: activeSection === item.id ? "#041016" : "#c2cada",
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.02em",
                padding: "0.55rem 0.95rem",
                borderRadius: "999px",
                background:
                  activeSection === item.id
                    ? "linear-gradient(135deg, #ff6b35, #00d9ff)"
                    : "transparent",
                transition: "all 0.22s ease",
              }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#contact"
          whileHover={{ y: -1.5, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="desktop-nav"
          style={{
            padding: "0.7rem 1rem",
            borderRadius: "999px",
            color: "#f0f0f5",
            background:
              "linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(0, 217, 255, 0.2))",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            fontSize: "0.8rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Let's Talk
        </motion.a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.06)",
            color: "#f0f0f5",
            fontSize: "1.2rem",
            cursor: "pointer",
            display: "none",
            alignItems: "center",
            justifyContent: "center",
          }}
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "100vh",
            background: "rgba(4, 7, 14, 0.72)",
            backdropFilter: "blur(6px)",
            display: "grid",
            justifyItems: "end",
            padding: "1rem",
          }}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            style={{
              width: "min(88vw, 360px)",
              height: "100%",
              borderRadius: "26px",
              background:
                "linear-gradient(180deg, rgba(8, 12, 22, 0.98), rgba(8, 12, 22, 0.88))",
              border: "1px solid rgba(255,255,255,0.16)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.2rem",
              }}
            >
              <span
                style={{
                  color: "#00d9ff",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                }}
              >
                Navigate
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.06)",
                  color: "#f0f0f5",
                  cursor: "pointer",
                }}
                aria-label="Close navigation"
              >
                <FaTimes />
              </button>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
              }}
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.85rem 0.9rem",
                    borderRadius: "14px",
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: activeSection === item.id ? "#041016" : "#f0f0f5",
                    background:
                      activeSection === item.id
                        ? "linear-gradient(135deg, #ff6b35, #00d9ff)"
                        : "rgba(255,255,255,0.04)",
                    border:
                      activeSection === item.id
                        ? "1px solid transparent"
                        : "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {item.label}
                  <span style={{ opacity: 0.6, fontSize: "0.75rem" }}>
                    0{navItems.findIndex((n) => n.id === item.id) + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}

function Hero() {
  const [text, setText] = useState("");
  const fullText = "Full-Stack Developer Student at PNC";

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!isDeleting) {
        index += 1;
        setText(fullText.slice(0, index));
        if (index === fullText.length) {
          isDeleting = true;
          timer = setTimeout(tick, 1100);
          return;
        }
      } else {
        index -= 1;
        setText(fullText.slice(0, index));
        if (index === 0) {
          isDeleting = false;
          timer = setTimeout(tick, 260);
          return;
        }
      }

      timer = setTimeout(tick, isDeleting ? 45 : 95);
    };

    timer = setTimeout(tick, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: "2rem",
        overflow: "hidden",
      }}
    >
      <Particles />
      <motion.div
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "12%",
          left: "8%",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,107,53,0.18), transparent 70%)",
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ opacity: [0.3, 0.55, 0.3], y: [0, -16, 0] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        style={{
          position: "absolute",
          right: "10%",
          top: "18%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,217,255,0.14), transparent 70%)",
          filter: "blur(12px)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        style={{ textAlign: "center", zIndex: 1, maxWidth: "800px" }}
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.7 }}>
          <p
            style={{
              color: "#00d9ff",
              fontSize: "1rem",
              marginBottom: "1rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Hello, I'm
          </p>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: "#f0f0f5" }}>SIENG </span>
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SOPHAT
            </span>
          </h1>
          <h2
            style={{
              fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
              color: "#8a8a9a",
              marginBottom: "2rem",
            }}
          >
            {text}
            <span style={{ color: "#ff6b35", animation: "blink 1s infinite" }}>
              |
            </span>
          </h2>
          <p
            style={{
              color: "#8a8a9a",
              maxWidth: "600px",
              margin: "0 auto 2.5rem 0",
              lineHeight: 1.8,
              fontSize: "1.1rem",
            }}
          >
            Creator of <strong style={{ color: "#ff6b35" }}>Nissaet</strong>{" "}
            revolutionizing internships in Cambodia. Building scalable MERN apps
            with modern animations and real-time features.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "1rem 2.5rem",
                background: "linear-gradient(135deg, #ff6b35, #ff8f5e)",
                color: "#0a0a0f",
                borderRadius: "50px",
                fontWeight: 600,
                boxShadow: "0 10px 30px rgba(255,107,53,0.3)",
              }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="/cv-sieng-sophat.pdf"
              download
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "1rem 2.5rem",
                background: "transparent",
                border: "2px solid #00d9ff",
                color: "#00d9ff",
                borderRadius: "50px",
                fontWeight: 600,
              }}
            >
              <FaDownload
                style={{ marginRight: "0.5rem", display: "inline" }}
              />
              Download CV
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#8a8a9a",
        }}
      >
        <FaArrowDown size={24} />
      </motion.div>
      <style>{`@keyframes blink { 0%,50%{opacity:1} 51%,100%{opacity:0} }`}</style>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      style={{ padding: "100px 2rem", background: "#0a0a0f" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              About{" "}
            </span>
            <span style={{ color: "#f0f0f5" }}>Me</span>
          </h2>
        </motion.div>
        <SectionDivider />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
            marginTop: "3rem",
          }}
        >
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            style={{ textAlign: "center" }}
          >
            <div
              style={{
                width: "280px",
                height: "280px",
                margin: "0 auto",
                borderRadius: "30px",
                background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
                padding: "4px",
              }}
            >
              <motion.div
                whileHover={{ scale: 1.04, rotate: -1 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "26px",
                  background: "#12121a",
                  backgroundImage: "url('/OP_3.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </div>
          </motion.div>
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <h3
              style={{
                fontSize: "1.8rem",
                color: "#f0f0f5",
                marginBottom: "1.5rem",
              }}
            >
              Full-Stack Developer Specializing in Internship Tech
            </h3>
            <p
              style={{
                color: "#8a8a9a",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
                fontSize: "1.05rem",
              }}
            >
              I'm <span style={{ color: "#ff6b35" }}>SIENG SOPHAT</span>, I am a
              motivated second-year student at Passerelles Numériques Cambodia,
              specializing in Web Development. I am eager to apply my skills in
              a real-world environment. I am seeking an internship opportunity
              to gain hands-on experience, contribute to meaningful projects,
              and continue developing my technical and problem-solving
              abilities.
            </p>
            <p
              style={{
                color: "#8a8a9a",
                lineHeight: 1.8,
                marginBottom: "2rem",
                fontSize: "1.05rem",
              }}
            >
              Passionate about bridging education and industry through
              technology. When not coding, I'm mentoring students and
              contributing to open-source.
            </p>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}
            >
              {[
                { value: "15+", label: "Projects", accent: "#ff6b35" },
                { value: "2+", label: "Years Exp", accent: "#00d9ff" },
                { value: "Nissaet", label: "Main Project", accent: "#ff6b35" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  whileHover={{ y: -4, scale: 1.02 }}
                  style={{ minWidth: "140px" }}
                >
                  <h4
                    style={{
                      fontSize: "2rem",
                      color: item.accent,
                      fontWeight: 700,
                    }}
                  >
                    {item.value}
                  </h4>
                  <p style={{ color: "#8a8a9a", fontSize: "0.9rem" }}>
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      id="education"
      style={{ padding: "100px 2rem", background: "#12121a" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
            marginBottom: "1rem",
            textAlign: "center",
          }}
        >
          <span
            style={{
              background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Education &{" "}
          </span>
          <span style={{ color: "#f0f0f5" }}>Journey</span>
        </motion.h2>
        <SectionDivider />
        <div className="timeline" style={{ marginTop: "3rem" }}>
          {education.map((edu, index) => (
            <motion.div
              key={edu.title}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 ? 50 : -50, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <div className="timeline-date">{edu.date}</div>
                <h3 style={{ color: "#f0f0f5", marginBottom: "0.5rem" }}>
                  {edu.title}
                </h3>
                <h4 style={{ color: "#00d9ff", marginBottom: "1rem" }}>
                  {edu.school}
                </h4>
                {edu.gpa && (
                  <div
                    style={{
                      color: "#ff6b35",
                      fontWeight: 600,
                      marginBottom: "1rem",
                    }}
                  >
                    GPA: {edu.gpa}
                  </div>
                )}
                <ul style={{ color: "#8a8a9a", fontSize: "0.95rem" }}>
                  {edu.achievements.map((ach, i) => (
                    <li
                      key={i}
                      style={{
                        marginBottom: "0.25rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        padding: "110px 2rem",
        background: "#12121a",
      }}
    >
      <div style={{ maxWidth: "1380px", margin: "0 auto" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.1rem)",
              marginBottom: "0.9rem",
              textAlign: "center",
              color: "#f0f0f5",
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            Development Skills
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#8a8a9a",
              fontSize: "1.05rem",
              maxWidth: "720px",
              margin: "0 auto 1rem",
            }}
          >
            Core technologies I use to ship reliable products end-to-end.
          </p>
        </motion.div>
        <SectionDivider />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
            marginTop: "3rem",
          }}
        >
          {skillBlocks.map((block, index) => (
            <motion.div
              key={block.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              style={{
                background: "rgba(26, 26, 37, 0.9)",
                backdropFilter: "blur(20px)",
                borderRadius: "24px",
                padding: "2.5rem 2rem 2.25rem",
                border: "1px solid rgba(128, 162, 204, 0.18)",
                boxShadow: "0 18px 45px rgba(0, 0, 0, 0.25)",
                minHeight: "100%",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: "2rem",
                }}
              >
                  <div
                    style={{
                      width: "78px",
                      height: "78px",
                      borderRadius: "18px",
                      background: "rgba(26, 26, 37, 0.95)",
                      border: "1px solid rgba(128, 162, 204, 0.2)",
                      boxShadow: "0 6px 18px rgba(0, 0, 0, 0.22)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <block.icon size={30} color="#17bfff" />
                  </div>
              </div>

              <h3
                style={{
                  textAlign: "center",
                  color: "#f0f0f5",
                  fontSize: "clamp(1.7rem, 2.4vw, 2.3rem)",
                  marginBottom: "1rem",
                  fontWeight: 800,
                }}
              >
                {block.title}
              </h3>
              <p
                style={{
                  textAlign: "center",
                  color: "#8a8a9a",
                  lineHeight: 1.8,
                  fontSize: "1rem",
                  maxWidth: "540px",
                  margin: "0 auto 2.1rem",
                }}
              >
                {block.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "0.9rem",
                }}
              >
                {block.items.map((item) => {
                  return (
                <motion.div
                      key={item.name}
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                      style={{
                        display: "inline-flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.3rem",
                        padding: "0.65rem 1rem",
                        borderRadius: "999px",
                        background: "rgba(18, 18, 26, 0.95)",
                        border: "1px solid rgba(128, 162, 204, 0.22)",
                        boxShadow: "0 8px 18px rgba(0, 0, 0, 0.25)",
                        minWidth: "80px",
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.7rem",
                          color: "#e8edf5",
                          fontWeight: 700,
                          fontSize: "0.98rem",
                        }}
                      >
                        <span
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            background: "rgba(26, 26, 37, 0.9)",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: `1px solid ${item.accent}33`,
                            flexShrink: 0,
                          }}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            style={{
                              width: "16px",
                              height: "16px",
                              objectFit: "contain",
                              display: "block",
                            }}
                          />
                        </span>
                        <span style={{ color: "#e8edf5" }}>{item.name}</span>
                      </div>
                      {item.level !== undefined && (
                        <div className="skill-bar-track" style={{ width: "100%" }}>
                          <motion.div
                            className="skill-bar-fill"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          style={{
            marginTop: "4rem",
            background: "transparent",
            border: "none",
            borderRadius: "0",
            padding: "0",
            boxShadow: "none",
          }}
        >
          <div
            style={{
              textAlign: "center",
              maxWidth: "760px",
              margin: "0 auto 2.5rem",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "0.58rem 1.5rem",
                borderRadius: "999px",
                background: "rgba(0, 188, 255, 0.08)",
                border: "1px solid rgba(0, 188, 255, 0.35)",
                color: "#03a9df",
                fontSize: "0.83rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              Human Skills
            </span>
            <h3
              style={{
                color: "#f0f0f5",
                marginTop: "1.3rem",
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              Professional Soft Skills
            </h3>
            <p
              style={{
                marginTop: "1rem",
                color: "#8a8a9a",
                fontSize: "1.03rem",
                lineHeight: 1.75,
              }}
            >
              Beyond the code, I focus on collaboration, communication, and
              adaptability to keep projects moving and teams aligned.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "1.3rem",
            }}
          >
            {softSkills.map((skill) => (
              <motion.article
                key={skill.title}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                style={{
                  background: "rgba(26, 26, 37, 0.9)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(128, 162, 204, 0.18)",
                  borderRadius: "24px",
                  boxShadow: "0 18px 45px rgba(0, 0, 0, 0.25)",
                  padding: "1.75rem 1.45rem 1.6rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "68px",
                    height: "68px",
                    margin: "0 auto 1.2rem",
                    borderRadius: "18px",
                    background: "rgba(26, 26, 37, 0.95)",
                    border: "1px solid rgba(128, 162, 204, 0.2)",
                    boxShadow: "0 6px 18px rgba(0, 0, 0, 0.22)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <skill.icon size={28} color="#0bb7e8" />
                </div>
                <h4
                  style={{
                    color: "#f0f0f5",
                    fontSize: "1.05rem",
                    marginBottom: "0.85rem",
                    fontWeight: 800,
                  }}
                >
                  {skill.title}
                </h4>
                <p
                  style={{
                    color: "#8a8a9a",
                    lineHeight: 1.7,
                    fontSize: "1rem",
                  }}
                >
                  {skill.description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const categories = [
    { id: "all", label: "All" },
    { id: "fullstack", label: "Full Stack" },
    { id: "frontend", label: "Frontend" },
    { id: "design", label: "Design" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      style={{ padding: "100px 2rem", background: "#12121a" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "1rem" }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
              marginBottom: "1rem",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Featured{" "}
            </span>
            <span style={{ color: "#f0f0f5" }}>Projects</span>
          </h2>
          <p style={{ color: "#8a8a9a", maxWidth: "600px", margin: "0 auto" }}>
            Showcasing my best work in full-stack development and modern web
            technologies.
          </p>
        </motion.div>
        <SectionDivider />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.6rem",
            marginTop: "2rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`filter-btn ${activeFilter === cat.id ? "active" : ""}`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              layout
              whileHover={{ y: -14, scale: 1.02, rotateX: 2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
                style={{
                  background: "rgba(26, 26, 37, 0.9)",
                  backdropFilter: "blur(20px)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "1px solid rgba(128, 162, 204, 0.18)",
                  transformStyle: "preserve-3d",
                  perspective: "1200px",
                }}
            >
              <div
                style={{
                  height: "220px",
                  background: `url(${project.image}) center/cover`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  variants={imageZoom}
                  initial="rest"
                  whileHover="hover"
                  transition={{ duration: 0.4 }}
                  style={{ width: "100%", height: "100%" }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: `url(${project.image}) center/cover`,
                    }}
                  />
                </motion.div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(10,10,15,0.95), transparent)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "1.5rem",
                  }}
                >
                  <motion.a
                    href={project.demoLink || project.link}
                    target="_blank"
                    rel="noopener"
                    whileHover={{ scale: 1.05 }}
                    style={{
                      background: "rgba(255,107,53,0.9)",
                      padding: "0.3rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#fff",
                      textDecoration: "none",
                    }}
                  >
                    Live Demo
                  </motion.a>
                </div>
              </div>
              <div style={{ padding: "1.8rem" }}>
                <h3
                  style={{
                    color: "#f0f0f5",
                    fontSize: "1.4rem",
                    marginBottom: "0.8rem",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    color: "#8a8a9a",
                    lineHeight: 1.6,
                    marginBottom: "1.2rem",
                  }}
                >
                  {project.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "0.3rem 0.8rem",
                        background: "rgba(0,217,255,0.1)",
                        border: "1px solid rgba(0,217,255,0.3)",
                        borderRadius: "16px",
                        color: "#00d9ff",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener"
                  whileHover={{ scale: 1.05, x: 4 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#00d9ff",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                  }}
                >
                  View Project <FaGithub style={{ fontSize: "1rem" }} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((current + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section style={{ padding: "80px 2rem", background: "#0a0a0f" }}>
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}
      >
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            fontSize: "2rem",
            marginBottom: "1rem",
            background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          What Clients Say
        </motion.h2>
        <SectionDivider />
        <div
          className="carousel"
          style={{
            display: "flex",
            overflow: "hidden",
            maxWidth: "600px",
            margin: "2.5rem auto 0",
          }}
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              className="carousel-item testimonial"
              whileHover={{ scale: 1.02 }}
              style={{
                padding: "2.5rem",
                borderRadius: "24px",
                minWidth: "100%",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              }}
              animate={{ x: `-${current * 100}%` }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
            >
              <p
                style={{
                  color: "#f0f0f5",
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                "{t.quote}"
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  color: "#ff6b35",
                }}
              >
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} size={20} />
                ))}
              </div>
              <h4 style={{ color: "#f0f0f5", marginTop: "1rem" }}>
                {t.author}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" }>({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 4000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("https://formspree.io/f/movjoolk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        showToast("Message sent successfully! I'll get back to you soon.", "success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        showToast("Failed to send message. Please try again.", "error");
      }
    } catch {
      showToast("Network error. Please check your connection and try again.", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "100px 2rem",
        background: "#12121a",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: "50%" }}
          animate={{ opacity: 1, y: 0, x: "50%" }}
          exit={{ opacity: 0, y: -20, x: "50%" }}
          className="toast-message"
          style={{
            position: "fixed",
            top: "2rem",
            right: "50%",
            zIndex: 9999,
            padding: "1rem 1.5rem",
            borderRadius: "12px",
            background: toast.type === "success"
              ? "rgba(0, 217, 255, 0.15)"
              : "rgba(255, 107, 53, 0.15)",
            border: `1px solid ${
              toast.type === "success"
                ? "rgba(0, 217, 255, 0.3)"
                : "rgba(255, 107, 53, 0.3)"
            }`,
            backdropFilter: "blur(12px)",
            color: "#f0f0f5",
            fontWeight: 600,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            whiteSpace: "nowrap",
          }}
        >
          <FaCheckCircle
            color={toast.type === "success" ? "#00d9ff" : "#ff6b35"}
          />
          {toast.message}
        </motion.div>
      )}

      <motion.div
        animate={{ x: [0, 18, 0], y: [0, -12, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "10%",
          left: "-6%",
          width: "260px",
          height: "260px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,107,53,0.12), transparent 70%)",
          filter: "blur(14px)",
          pointerEvents: "none",
        }}
      />
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b35, #00d9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Get{" "}
            </span>
            <span style={{ color: "#f0f0f5" }}>In Touch</span>
          </h2>
        </motion.div>
        <SectionDivider />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "start",
            maxWidth: "1000px",
            margin: "3rem auto 0",
          }}
          className="contact-grid"
        >
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div>
              <label
                style={{
                  color: "#f0f0f5",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="contact-input"
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(26,26,37,0.8)",
                  border: "1px solid rgba(42,42,58,0.5)",
                  borderRadius: "12px",
                  color: "#f0f0f5",
                  fontSize: "1rem",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  color: "#f0f0f5",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="contact-input"
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(26,26,37,0.8)",
                  border: "1px solid rgba(42,42,58,0.5)",
                  borderRadius: "12px",
                  color: "#f0f0f5",
                  fontSize: "1rem",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  color: "#f0f0f5",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
                rows={5}
                className="contact-textarea"
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(26,26,37,0.8)",
                  border: "1px solid rgba(42,42,58,0.5)",
                  borderRadius: "12px",
                  color: "#f0f0f5",
                  resize: "vertical",
                }}
              />
            </div>
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={sending ? {} : { scale: 1.03, y: -2 }}
              whileTap={sending ? {} : { scale: 0.98 }}
              style={{
                padding: "1.2rem 2.5rem",
                background: submitted
                  ? "linear-gradient(135deg, #00d9ff, #00b8d4)"
                  : sending
                  ? "linear-gradient(135deg, #666, #888)"
                  : "linear-gradient(135deg, #ff6b35, #ff8f5e)",
                color: "#0a0a0f",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: sending ? "not-allowed" : "pointer",
                opacity: sending ? 0.7 : 1,
              }}
            >
              {sending ? "Sending..." : submitted ? "Sent!" : "Send Message"}
            </motion.button>
          </motion.form>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3
              style={{
                color: "#f0f0f5",
                fontSize: "1.5rem",
                marginBottom: "1.5rem",
              }}
            >
              Let's Connect
            </h3>
            <p
              style={{
                color: "#8a8a9a",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Open to collaborations, freelance projects, or internship platform
              partnerships.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5, rotate: -3 }}
                  style={{
                    width: "56px",
                    height: "56px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(26, 26, 37, 0.8)",
                    border: "2px solid rgba(128, 162, 204, 0.25)",
                    borderRadius: "16px",
                    color: "#f0f0f5",
                    fontSize: "1.3rem",
                  }}
                >
                  <link.icon />
                </motion.a>
              ))}
            </div>
            <motion.a
              href="/cv-sieng-sophat.pdf"
              download
              whileHover={{ scale: 1.05, y: -2 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.8rem",
                marginTop: "2rem",
                padding: "1rem 2rem",
                background: "linear-gradient(135deg, #00d9ff, #00b8d4)",
                color: "#0a0a0f",
                borderRadius: "50px",
                fontWeight: 600,
                fontSize: "1rem",
                boxShadow: "0 10px 30px rgba(0,217,255,0.3)",
              }}
            >
              <FaDownload /> Download Full CV
            </motion.a>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        padding: "2rem",
        background: "#0a0a0f",
        borderTop: "1px solid rgba(42, 42, 58, 0.5)",
        textAlign: "center",
      }}
    >
      <p style={{ color: "#8a8a9a", fontSize: "0.9rem" }}>
        &copy; 2024 Sieng Sophat. Built with React 19 & Framer Motion. All rights
        reserved.
      </p>
    </footer>
  );
}

function App() {
  const theme = {
    bgPrimary: "#0a0a0f",
    bgSecondary: "#12121a",
    surface: "rgba(26,26,37,0.9)",
    bgCard: "rgba(26,26,37,0.95)",
    textPrimary: "#f9fafb",
    textSecondary: "#9ca3af",
    accentPrimary: "#f59e0b",
    accentSecondary: "#0891b2",
    border: "rgba(55,65,81,0.3)",
    shadow: "rgba(0,0,0,0.3)",
  };

  return (
    <>
      <div
        className="theme-dark"
        style={{ position: "relative", minHeight: "100vh" }}
      >
        <DynamicBackground />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Navigation />
          <FloatingSocialBar />
          <Hero />
          <About />
          <Education />
          <SkillsSection />
          <ProjectsSection />
          <Testimonials />
          <Contact />
          <Footer />
          <ScrollToTop />
        </div>
      </div>

      <style>{`
        :root {
          --bg-primary: ${theme.bgPrimary};
          --bg-secondary: ${theme.bgSecondary};
          --surface: ${theme.surface};
          --bg-card: ${theme.bgCard};
          --text-primary: ${theme.textPrimary};
          --text-secondary: ${theme.textSecondary};
          --accent-primary: ${theme.accentPrimary};
          --accent-secondary: ${theme.accentSecondary};
          --border: ${theme.border};
          --shadow: ${theme.shadow};
        }

        * {
          color-scheme: dark !important;
        }

        body {
          background: var(--bg-primary) !important;
        }

        .theme-dark * {
          transition: background 0.2s ease, color 0.2s ease, border 0.2s ease, box-shadow 0.2s ease;
        }

        body, .theme-dark {
          background: var(--bg-primary) !important;
          color: var(--text-primary) !important;
        }

        section {
          background: transparent !important;
        }

        div[style*="12121a"], div[style*="0a0a0f"],
        div[style*="background: '#12121a'"], div[style*="background: '#0a0a0f'"] {
          background: var(--bg-secondary) !important;
        }

        div[style*="rgba(26,26,37"], div[style*="rgba(255,255,255"],
        div[style*="backdropFilter"], div[class*="glass"] {
          background: var(--bg-card) !important;
          border-color: var(--border) !important;
          box-shadow: 0 10px 25px var(--shadow) !important;
          backdrop-filter: blur(10px) !important;
        }

        [style*="f0f0f5"], [style*="color: '#f0f0f5'"],
        [style*="color: '#f8fafc'"], h1, h2, h3 {
          color: var(--text-primary) !important;
        }

        [style*="8a8a9a"], [style*="color: '#8a8a9a'"],
        [style*="color: '#94a3b8'"], p {
          color: var(--text-secondary) !important;
        }

        [style*="border"], border {
          border-color: var(--border) !important;
        }

        img {
          filter: drop-shadow(0 2px 8px var(--shadow)) !important;
        }

        button:hover, a[href]:hover {
          transform: translateY(-1px) !important;
        }
      `}</style>
    </>
  );
}

export default App;