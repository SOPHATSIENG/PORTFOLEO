import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaHome, FaUser, FaGraduationCap, FaCode, FaBriefcase, FaEnvelope } from "react-icons/fa";

const icons = [FaHome, FaUser, FaGraduationCap, FaCode, FaBriefcase, FaEnvelope];
const items = ["hero", "about", "education", "skills", "projects", "contact"];
export default function Navigation() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState("hero");
  useEffect(() => {
    function update() {
      const intro = document
        .querySelector(".portfolio-intro")
        ?.getBoundingClientRect();
      const showingTitle =
        !!intro &&
        intro.top <= innerHeight * 0.4 &&
        intro.bottom > innerHeight * 1.2;
      const folders = document
        .getElementById("folders")
        ?.getBoundingClientRect();
      const showingFolders =
        !!folders &&
        folders.top <= innerHeight * 0.4 &&
        folders.bottom > innerHeight * 0.4;
      if (showingTitle || showingFolders) {
        setActive("projects");
        return;
      }
      const current = items
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.4,
        )
        .pop();
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : (current ?? "hero"),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav
      aria-label="Main"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bar = event.currentTarget;
        const x = event.clientX - bar.getBoundingClientRect().left;
        bar.style.setProperty("--shine", x + "px");
      }}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty("--shine")}
    >
      <div id="links">
        {items.map((id, index) => {
          const Icon = icons[index];
          return (
            <a
              key={id}
              href={id === "projects" ? "#folders" : "#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {active === id && (
                <motion.span
                  className="indicator"
                  layoutId={reduced ? undefined : "nav-indicator"}
                  transition={{ type: "spring", stiffness: 430, damping: 31 }}
                />
              )}
              <Icon aria-hidden />
              <span className="nav-label">
                {id === "hero" ? "Home" : id === "projects" ? "Portfolio" : id}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
