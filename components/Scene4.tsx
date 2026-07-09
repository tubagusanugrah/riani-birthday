"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function Scene4({ onComplete }: { onComplete: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer perspective-1000"
      onClick={handleOpen}
    >
      <div className="relative w-64 md:w-80 h-80 md:h-96 flex flex-col items-center justify-center">
        {/* Card */}
        <motion.div 
          animate={{ scale: isOpen ? 0.8 : 1, opacity: isOpen ? 0 : 1, rotateY: isOpen ? 180 : 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-white rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.4)] border border-pink-100 flex flex-col items-center justify-center"
        >
          {/* Heart */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-pink-500 z-10"
          >
            <Heart size={64} fill="currentColor" strokeWidth={1} />
          </motion.div>

          {/* Hands holding the card placeholder */}
          <div className="absolute -bottom-10 inset-x-0 h-24 flex justify-between px-4 pointer-events-none opacity-80">
            {/* Left Hand */}
            <div className="w-16 h-16 bg-orange-100 rounded-full border-2 border-orange-200 transform rotate-12 relative shadow-lg">
              <div className="absolute -top-2 left-2 w-4 h-8 bg-orange-100 rounded-full border-t-2 border-orange-200" />
            </div>
            {/* Right Hand */}
            <div className="w-16 h-16 bg-orange-100 rounded-full border-2 border-orange-200 transform -rotate-12 relative shadow-lg">
              <div className="absolute -top-2 right-2 w-4 h-8 bg-orange-100 rounded-full border-t-2 border-orange-200" />
            </div>
          </div>
        </motion.div>

        {!isOpen && (
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -bottom-16 w-full text-center text-white font-outfit tracking-widest text-lg text-glow"
          >
            Click to Open
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
