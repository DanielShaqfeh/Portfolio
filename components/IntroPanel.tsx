"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import GlobeAnimation from "./GlobeAnimation";
import { useReady } from "./ReadyContext";

const socials = [
  { href: "https://github.com/DanielShaqfeh", label: "GitHub", Icon: GithubIcon },
  { href: "https://www.linkedin.com/in/daniel-shaqfeh-8021a8253/", label: "LinkedIn", Icon: LinkedinIcon },
  { href: "mailto:danielshaqfeh@gmail.com", label: "Email", Icon: Mail },
];

export default function IntroPanel() {
  const ready = useReady();
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
      className="relative z-10 mx-auto my-auto flex w-[calc(100%-2rem)] max-w-[400px] flex-col justify-between gap-6 bg-black/80 p-6 backdrop-blur-sm shadow-brand-red md:absolute md:m-0 md:inset-x-auto md:bottom-[12%] md:left-[5%] md:w-[min(400px,88vw)] md:max-w-none md:min-h-[440px] md:p-7"
    >
      <div>
        <p className="text-base font-semibold text-[#e04a4a]">Hi, I&apos;m</p>
        <h1
          className="mt-1 text-5xl leading-none text-white"
          style={{ fontFamily: "var(--font-pattaya), cursive" }}
        >
          Daniel Shaqfeh
        </h1>
        <p className="mt-4 text-lg font-semibold text-white">
          Where problems end with solutions.
        </p>
        <p className="mt-2 text-base leading-relaxed text-white/75">
          I build software, break problems into smaller pieces, and explore AI-driven
          solutions.
        </p>
      </div>
      <GlobeAnimation className="h-[130px]" />
      <div className="flex gap-6">
        {socials.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="inline-block text-[#e04a4a] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(224,74,74,0.9)]"
          >
            <Icon size={28} />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
