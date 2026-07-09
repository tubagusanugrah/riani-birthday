"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/config/config";
import { Heart } from "lucide-react";

// ─── WordFlash Component ────────────────────────────────────────────────────────
// Simple, GPU-friendly: scale + opacity only. No blur, no canvas, no per-letter.

interface WordFlashProps {
  text: string;
  holdDuration?: number;
  onComplete: () => void;
}

function WordFlash({ text, holdDuration = 1000, onComplete }: WordFlashProps) {
  useEffect(() => {
    // Enter (300ms) + hold + exit (400ms)
    const t = setTimeout(() => onComplete(), 300 + holdDuration + 400);
    return () => clearTimeout(t);
  }, [holdDuration, onComplete]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.h2
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="text-6xl md:text-8xl font-bold tracking-widest font-outfit text-center select-none"
        style={{ color: "#FF5FD2", willChange: "opacity" }}
      >
        {text}
      </motion.h2>
    </div>
  );
}

// ─── Scene2 ────────────────────────────────────────────────────────────────────

const SEQUENCE = [
  { text: "3",             hold: 700 },
  { text: "2",             hold: 700 },
  { text: "1",             hold: 700 },
  { text: "HAPPY",         hold: 900 },
  { text: "BIRTHDAY",      hold: 900 },
  { text: "TO",            hold: 700 },
  { text: config.girlName, hold: 1200 },
];

export default function Scene2({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [showHeart, setShowHeart] = useState(false);

  // Matrix background (hearts/stars falling)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const symbols = "♥♡✦★✧*";
    const fontSize = 20;
    const columns = Math.ceil(canvas.width / fontSize);
    const drops: number[] = Array.from({ length: columns }, () => 1);

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(236,72,153,0.65)";
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const sym = symbols[Math.floor(Math.random() * symbols.length)];
        ctx.fillText(sym, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const id = setInterval(draw, 55);
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { clearInterval(id); window.removeEventListener("resize", onResize); };
  }, []);

  const handleStepComplete = useCallback(() => {
    const next = step + 1;
    if (next < SEQUENCE.length) {
      setStep(next);
    } else {
      setShowHeart(true);
      setTimeout(() => onComplete(), 3500);
    }
  }, [step, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-10 bg-black"
    >
      {/* Matrix raining background */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40" />

      {/* Word flash sequence */}
      <AnimatePresence mode="wait">
        {!showHeart && step < SEQUENCE.length && (
          <WordFlash
            key={step}
            text={SEQUENCE[step].text}
            holdDuration={SEQUENCE[step].hold}
            onComplete={handleStepComplete}
          />
        )}
      </AnimatePresence>

      {/* Heart finale */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            key="heart"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.15, 1], opacity: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 flex items-center justify-center text-[#FF5FD2]"
          >
            <Heart size={160} fill="currentColor" className="drop-shadow-[0_0_40px_rgba(255,95,210,1)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
