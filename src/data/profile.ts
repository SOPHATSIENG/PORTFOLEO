import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
export const profile = { name: "Sieng Sophat", cv: "/cv-sieng-sophat.pdf" };
export const socialLinks = [
  { icon: FaGithub, href: "https://github.com/SOPHATSIENG", label: "GitHub", detail: "@SOPHATSIENG", color: "#151923" },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/sophat-sieng-08a238394/",
    label: "LinkedIn",
    detail: profile.name,
    color: "#0a66c2",
  },
  {
    icon: FaEnvelope,
    href: "mailto:sophat.sieng@student.passerellesnumeriques.org",
    label: "Email",
    detail: "sophat.sieng@student.passerellesnumeriques.org",
    color: "#245ce5",
  },
];
