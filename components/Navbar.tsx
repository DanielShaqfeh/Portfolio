"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReady } from "./ReadyContext";
import { goToSection } from "@/lib/sections";
import { Award, Briefcase, CodeXml, FolderOpen, Menu, User, X } from "lucide-react";

const items = [
  { id: "about", href: "#about", label: "About", Icon: User },
  { id: "experience", href: "#experience", label: "Experience", Icon: Briefcase },
  { id: "projects", href: "#projects", label: "Projects", Icon: FolderOpen },
  { id: "skills", href: "#skills", label: "Skills", Icon: CodeXml },
  { id: "achievements", href: "#achievements", label: "Achievements", Icon: Award },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const ready = useReady();

  useEffect(() => {
    const els = ["home", ...items.map((i) => i.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed right-6 top-6 z-50 md:left-1/2 md:right-auto md:-translate-x-1/2"
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center bg-black/60 text-[#d8d3c9] shadow-brand backdrop-blur-md transition-colors duration-300 hover:text-[#e04a4a] md:hidden"
        >
          {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>

        <ul className="hidden items-center gap-1 rounded-none bg-black/60 py-[5px] px-[15px] shadow-brand backdrop-blur-md md:flex">
          {items.map(({ id, href, label, Icon }, i) => {
            const isActive = active === id;
            return (
              <motion.li
                key={id}
                className="flex items-center"
                initial={{ opacity: 0, scale: 0.3, y: 10 }}
                animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.3, y: 10 }}
                transition={{ delay: 0.2 + i * 0.22, type: "spring", stiffness: 260, damping: 16 }}
              >
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(id);
                  }}
                  aria-label={label}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative flex h-11 w-11 items-center justify-center transition-colors duration-300 hover:text-[#e04a4a] ${
                    isActive ? "text-[#e04a4a]" : "text-[#d8d3c9]"
                  }`}
                >
                  <Icon size={22} strokeWidth={1.6} />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-full z-30 mt-3 -translate-x-1/2 -translate-y-2 whitespace-nowrap rounded-none bg-black/90 px-3 py-1.5 text-xs font-medium tracking-wide text-white opacity-0 shadow-[8px_8px_8px_-2px_#000] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    {label}
                  </span>
                </a>
                {i < items.length - 1 && (
                  <motion.span
                    aria-hidden
                    className="mx-1 h-0 w-5 border-t-2 border-dotted border-[#7a7266] lg:w-8"
                    style={{ transformOrigin: "left center" }}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={ready ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
                    transition={{ delay: 0.2 + (i + 1) * 0.22 + 0.05, duration: 0.5, ease: "easeOut" }}
                  />
                )}
              </motion.li>
            );
          })}
        </ul>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="backdrop"
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 cursor-default bg-black/50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.aside
              key="drawer"
              className="fixed inset-y-0 right-0 z-40 flex w-64 flex-col gap-2 bg-black/90 pt-24 shadow-brand backdrop-blur-md md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              {items.map(({ id, href, label, Icon }, i) => {
                const isActive = active === id;
                return (
                  <motion.a
                    key={id}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      goToSection(id);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center gap-4 px-6 py-4 text-base font-semibold tracking-wide transition-colors duration-300 hover:text-[#e04a4a] ${
                      isActive ? "text-[#e04a4a]" : "text-[#d8d3c9]"
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
                  >
                    <Icon size={20} strokeWidth={1.6} />
                    {label}
                  </motion.a>
                );
              })}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
