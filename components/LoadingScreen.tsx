"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import UniqueLoading from "./UniqueLoading";
import { useSetReady } from "./ReadyContext";

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const setReady = useSetReady();

  useEffect(() => {
    let cancelled = false;

    const img = new window.Image();
    img.src = "/team.jpg";
    const imageReady = new Promise<void>((resolve) => {
      if (img.complete && img.naturalWidth > 0) return resolve();
      img.onload = () => resolve();
      img.onerror = () => resolve();
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    const minimumTime = new Promise<void>((resolve) => setTimeout(resolve, 2500));

    Promise.all([imageReady, fontsReady, minimumTime]).then(() => {
      if (!cancelled) setDone(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => setReady(true)}>
      {!done && (
        <motion.div
          key="loader"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#131210]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <UniqueLoading size="lg" text="" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
