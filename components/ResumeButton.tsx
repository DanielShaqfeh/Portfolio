"use client";

import { motion } from "framer-motion";
import { useReady } from "./ReadyContext";

export default function ResumeButton() {
  const ready = useReady();
  return (
    <motion.a
      href="/resume.pdf"
      download="Daniel_Shaqfeh_Resume.pdf"
      initial={{ opacity: 0, x: 40 }}
      animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
      transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
      className="group fixed left-6 top-6 z-20 overflow-hidden bg-black px-4 py-2 text-xs font-extrabold md:px-6 md:py-3 md:text-sm italic tracking-wide shadow-brand-red transition-[box-shadow] duration-500 ease-out md:left-auto md:right-6 md:top-[29px] lg:right-28"
    >
      <span className="text-red-slide inline-block group-hover:[background-position:0_0]">
        RESUME
      </span>
    </motion.a>
  );
}
