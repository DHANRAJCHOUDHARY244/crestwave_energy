"use client";

import { motion } from "framer-motion";

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  hover = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={
        hover ? { y: -4, transition: { duration: 0.2 } } : undefined
      }
      className={`rounded-2xl border border-green-200 bg-white/50 transition-colors duration-300 ${
        hover ? "hover:border-green-500/30" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
