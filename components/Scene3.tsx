"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// chicken.gif per-loop duration = ~2010ms → 2 loops = ~4020ms
const GIF_LOOP_DURATION = 2010;
const GIF_LOOPS = 2;
const ADVANCE_DELAY = GIF_LOOP_DURATION * GIF_LOOPS + 500; // extra 500ms buffer

export default function Scene3({ onComplete }: { onComplete: () => void }) {
  const [hearts, setHearts] = useState<{ x: number; duration: number; delay: number }[]>([]);
  const [gifDone, setGifDone] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const width = typeof window !== "undefined" ? window.innerWidth : 1000;

    const initTimer = setTimeout(() => {
      setHearts(
        [...Array(20)].map(() => ({
          x: Math.random() * width,
          duration: Math.random() * 5 + 5,
          delay: Math.random() * 5,
        }))
      );
    }, 0);

    // Stop GIF after 2 loops by replacing src with blank
    const gifStopTimer = setTimeout(() => {
      setGifDone(true);
    }, GIF_LOOP_DURATION * GIF_LOOPS);

    // Advance to next scene after 2 loops + small buffer
    const advanceTimer = setTimeout(() => {
      onComplete();
    }, ADVANCE_DELAY);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(gifStopTimer);
      clearTimeout(advanceTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: heart.x, opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: "linear",
            }}
            className="absolute text-pink-400 text-sm drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* GIF — frozen after 2 loops */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        {!gifDone ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src="/images/chicken.gif"
            alt="Happy Birthday"
            className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_0_30px_rgba(236,72,153,0.6)]"
          />
        ) : (
          // After 2 loops: show static last frame using canvas trick — just fade out smoothly
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-64 h-64 md:w-80 md:h-80"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
