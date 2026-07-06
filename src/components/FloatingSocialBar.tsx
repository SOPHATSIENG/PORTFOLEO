import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const links = [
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

export default function FloatingSocialBar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      style={{
        position: "fixed",
        left: "1.5rem",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        gap: "0.8rem",
      }}
      className="floating-social"
    >
      {links.map((link) => (
        <motion.a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2, x: 4, color: "#ff6b35" }}
          whileTap={{ scale: 0.9 }}
          style={{
            width: "44px",
            height: "44px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "12px",
            background: "rgba(26, 26, 37, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            color: "#c2cada",
            fontSize: "1.2rem",
            backdropFilter: "blur(8px)",
            transition: "all 0.2s ease",
          }}
          aria-label={link.label}
        >
          <link.icon />
        </motion.a>
      ))}
      <div
        style={{
          width: "1px",
          height: "60px",
          background: "linear-gradient(to bottom, #ff6b35, #00d9ff)",
          margin: "0.5rem auto 0",
        }}
      />
      <style>{`
        @media (max-width: 768px) {
          .floating-social { display: none !important; }
        }
      `}</style>
    </motion.div>
  );
}