"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="text-pink-500 mb-6"
      >
        <Heart size={64} fill="currentColor" className="drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]" />
      </motion.div>
      <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-pink-500 shadow-[0_0_10px_#ec4899]"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ ease: "easeOut" }}
        />
      </div>
      <p className="text-pink-300 mt-4 font-outfit font-medium text-lg tracking-wider">
        Loading {Math.min(progress, 100)}%
      </p>
    </div>
  );
}
