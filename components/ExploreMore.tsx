"use client";

import { motion } from "framer-motion";
import { useReady } from "./ReadyContext";
import { goToSection } from "@/lib/sections";

const letters = "Scroll to explore".split("");

export default function ExploreMore() {
  const ready = useReady();
  return (
    <motion.a
      href="#about"
      onClick={(e) => {
        e.preventDefault();
        goToSection("about");
      }}
      aria-label="Scroll to explore"
      className="relative z-10 mx-auto mb-6 block w-fit text-2xl font-bold uppercase tracking-[0.15em] text-[#e04a4a] drop-shadow-[8px_8px_8px_#000] md:absolute md:bottom-8 md:left-1/2 md:mx-0 md:mb-0 md:mt-0 md:-translate-x-1/2 md:text-3xl"
      animate={{ y: ready ? [0, -10, 0] : 0 }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    >
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.6 + i * 0.04, duration: 0.4 }}
          className="inline-block"
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </motion.a>
  );
}
