import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        height: "2px",
        width: "80%",
        maxWidth: "200px",
        margin: "0 auto",
        background: "linear-gradient(90deg, transparent, #ff6b35, #00d9ff, transparent)",
        borderRadius: "2px",
        transformOrigin: "center",
      }}
    />
  );
}