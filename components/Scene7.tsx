"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { config } from "@/config/config";
import confetti from "canvas-confetti";
import Image from "next/image";

export default function Scene7() {
  const [positions, setPositions] = useState<{ x: number, y: number }[]>([]);
  const [hearts, setHearts] = useState<{ x: number; duration: number; delay: number }[]>([]);
  const [photoStarts, setPhotoStarts] = useState<{ x: number; y: number }[]>([]);

  const photoCount = 24;
  const duplicatedPhotos = Array(photoCount).fill(0).map((_, i) => config.photos[i % config.photos.length]);

  useEffect(() => {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1000;

    const initTimer = setTimeout(() => {
      setHearts([...Array(15)].map(() => ({
        x: Math.random() * width - 500,
        duration: Math.random() * 5 + 5,
        delay: Math.random() * 5
      })));

      setPhotoStarts([...Array(photoCount)].map(() => ({
        x: (Math.random() - 0.5) * 1000,
        y: (Math.random() - 0.5) * 1000
      })));
    }, 0);

    // Generate heart shape coordinates
    const newPositions: { x: number; y: number }[] = [];
    for (let i = 0; i < photoCount; i++) {
      const t = (i / photoCount) * Math.PI * 2;
      // Heart equation
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      // Scale and offset
      // On mobile, scale should be smaller
      const scale = typeof window !== 'undefined' && window.innerWidth < 768 ? 8 : 15;
      newPositions.push({ x: x * scale, y: y * scale });
    }
    const posTimer = setTimeout(() => {
      setPositions(newPositions);
    }, 0);

    // Confetti effect
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const intervalId = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(intervalId);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => {
      clearTimeout(posTimer);
      clearTimeout(initTimer);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-transparent overflow-hidden"
    >
      <div className="relative w-full h-full flex items-center justify-center">

        {/* Floating Hearts */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            initial={{ y: "100vh", x: hearts[i]?.x ?? 0, opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: hearts[i]?.duration ?? 5,
              repeat: Infinity,
              delay: hearts[i]?.delay ?? 0,
              ease: "linear"
            }}
            className="absolute text-pink-500 text-2xl drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]"
          >
          </motion.div>
        ))}

        {/* Photos forming a heart */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[2px]">
          {positions.map((pos, i) => (
            <motion.div
              key={i}
              initial={{ x: photoStarts[i]?.x ?? 0, y: photoStarts[i]?.y ?? 0, opacity: 0, scale: 0 }}
              animate={{
                x: pos.x,
                y: pos.y,
                opacity: 1,
                scale: 1,
                rotate: (i % 2 === 0 ? 1 : -1) * ((i * 7) % 15)
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                type: "spring",
                stiffness: 40
              }}
              className="absolute w-12 h-16 md:w-16 md:h-20 lg:w-20 lg:h-24 -ml-6 -mt-8 md:-ml-8 md:-mt-10 lg:-ml-10 lg:-mt-12 bg-white p-1 pb-3 shadow-[0_0_15px_rgba(236,72,153,0.8)] border-4 border-white"
            >
              <div className="relative w-full h-full overflow-hidden bg-pink-100">
                <Image
                  src={duplicatedPhotos[i]}
                  alt="Memory"
                  fill
                  className="object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-pink-300 -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: [1, 1.05, 1] }}
          transition={{ duration: 2, delay: 3, repeat: Infinity }}
          className="absolute z-30 flex flex-col items-center"
        >
        </motion.div>
      </div>
    </motion.div>
  );
}
