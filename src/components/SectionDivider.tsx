import { motion, useReducedMotion } from "framer-motion";
import { reveal } from "../motion/variants";
export default function SectionDivider({ title }: { title: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.h2
      variants={reveal}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true }}
    >
      {title}
    </motion.h2>
  );
}
