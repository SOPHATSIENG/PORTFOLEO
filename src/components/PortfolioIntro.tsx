import ProjectBackground from "./ProjectBackground";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function PortfolioIntro() {
  const intro = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: intro,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(
    scrollYProgress,
    [0.08, 0.46, 0.67, 0.88],
    [1, 4.25, 12, 34],
  );
  const rotate = useTransform(scrollYProgress, [0.08, 0.46, 0.88], [0, -4, -8]);
  const opacity = useTransform(scrollYProgress, [0.74, 0.98], [1, 0]);
  const wash = useTransform(scrollYProgress, [0.58, 0.78], [0, 1]);

  // Release the pointer before the gallery controls appear.
  const pointerEvents = useTransform(
    scrollYProgress,
    (progress): "auto" | "none" => (progress < 0.74 ? "auto" : "none"),
  );
  return (
    <div
      id="portfolio-intro"
      className="portfolio-intro"
      ref={intro}
      aria-hidden="true"
    >
      <motion.div
        className="portfolio-stage"
        style={{ opacity, pointerEvents }}
      >
        <ProjectBackground dark />
        <motion.div className="zoom-title" style={{ scale, rotate }}>
          PORTFOLIO
        </motion.div>
        <motion.div className="portfolio-wash" style={{ opacity: wash }} />
      </motion.div>
    </div>
  );
}
