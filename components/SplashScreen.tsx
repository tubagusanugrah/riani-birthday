"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/config/config";

interface SplashScreenProps {
  onEnter: () => void;
}

export default function SplashScreen({ onEnter }: SplashScreenProps) {
  const [clicked, setClicked] = useState(false);

  const handleEnter = () => {
    if (clicked) return;
    setClicked(true);
    onEnter();
  };

  return (
    <AnimatePresence>
      {!clicked && (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black cursor-pointer select-none"
          onClick={handleEnter}
        >
          {/* Ambient glow background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #FF5FD2 0%, #9B2C7A 40%, transparent 70%)",
                filter: "blur(80px)",
              }}
            />
          </div>

          {/* Floating hearts */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-500/30 text-4xl pointer-events-none"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2.5 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            >
              ♥
            </motion.div>
          ))}

          {/* Main content */}
          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-pink-400/70 text-sm tracking-[0.3em] uppercase font-outfit font-medium"
            >
              A special message for
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-bold font-outfit"
              style={{
                background: "linear-gradient(135deg, #FF5FD2 0%, #FF8FE8 50%, #FFB3F0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "none",
                filter: "drop-shadow(0 0 30px rgba(255,95,210,0.4))",
              }}
            >
              {config.girlName}
            </motion.h1>

            {/* Enter button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="mt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnter}
                className="relative px-10 py-4 rounded-full font-outfit font-semibold text-base tracking-widest text-white overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #FF5FD2, #C026A0)",
                  boxShadow: "0 0 30px rgba(255,95,210,0.5), 0 0 60px rgba(255,95,210,0.2)",
                }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
                  }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <span className="relative">✨ Buka Hadiah</span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
