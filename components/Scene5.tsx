"use client";

import { motion } from "framer-motion";
import { config } from "@/config/config";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

// Dynamic import → prevent SSR crash
const HTMLFlipBook = dynamic(
  () => import("react-pageflip").then((m) => (m.default ?? m) as unknown as React.ComponentType<Record<string, unknown>>),
  { ssr: false }
);

// ─── Typewriter hook ───────────────────────────────────────────────────────────
function useTypewriter(text: string, active: boolean, speed = 45) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!active) {
      const t = setTimeout(() => setDisplayed(""), 0);
      return () => clearTimeout(t);
    }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => { clearInterval(id); setDisplayed(""); };
  }, [active, text, speed]);
  return displayed;
}

// ─── Scene5 ────────────────────────────────────────────────────────────────────
export default function Scene5({ onComplete }: { onComplete: () => void }) {
  const [currentPage, setCurrentPage] = useState(0);
  const bookRef = useRef<{ pageFlip: () => { getCurrentPageIndex: () => number } } | null>(null);

  // Responsive dims — width is ONE page (half the open-book)
  const [dims, setDims] = useState({ pageW: 180, bookH: 400 });
  useEffect(() => {
    const calc = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      // Full open-book width: 96vw on mobile, 88vw on desktop, capped at 560px
      const openBookW = Math.min(Math.floor(vw * (isMobile ? 0.96 : 0.88)), 560);
      const pageW = Math.floor(openBookW / 2);
      // Book height: taller on mobile
      const bookH = Math.min(Math.floor(vh * (isMobile ? 0.62 : 0.58)), 480);
      setDims({ pageW, bookH });
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const handleFlip = (e: { data: number }) => {
    const page = e.data;
    setCurrentPage(page);
    // last spread (spread 3) → trigger complete
    if (page >= 5) {
      setTimeout(() => onComplete(), 900);
    }
  };

  const photos = config.photos;

  // Typewriter texts — active during their corresponding spread
  const slide1Text = useTypewriter("Happy Birthday My Love!", currentPage >= 1 && currentPage <= 2, 80);
  const slide2Text = useTypewriter(
    "May this year bring you everything you've been dreaming off! stay healthy and stay with me love!",
    currentPage >= 3 && currentPage <= 4,
    70
  );

  // Pick which typewriter text to show (0 = cover)
  const activeText =
    currentPage === 0 ? ""
      : currentPage <= 2 ? slide1Text
        : slide2Text;

  const pageCls = "w-full h-full bg-white overflow-hidden";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full px-3 flex flex-col items-center gap-3"
        style={{ maxWidth: dims.pageW * 2 + 16 }}
      >
        {/* ── Fixed text card on top — only on photo pages ─────────── */}
        {currentPage > 0 && currentPage <= 4 && (
          <div className="w-full bg-white rounded-[20px] py-3 px-5 shadow-lg border border-pink-100/60 shrink-0 min-h-[48px] flex items-center justify-center">
            <h1
              className="text-center text-xl md:text-2xl lg:text-3xl"
              style={{ fontFamily: "var(--font-cursive)", color: "#c2547a" }}
            >
              {activeText}
              <span className="animate-pulse">|</span>
            </h1>
          </div>
        )}

        {/* ── HTMLFlipBook — landscape (left + right pages) ─────────── */}
        <HTMLFlipBook
          ref={bookRef}
          width={dims.pageW}
          height={dims.bookH}
          size="fixed"
          minWidth={120}
          maxWidth={260}
          minHeight={260}
          maxHeight={400}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={handleFlip}
          drawShadow={true}
          flippingTime={850}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={true}
          autoSize={false}
          usePortrait={false}
          startPage={0}
          startZIndex={0}
          clickEventForward={false}
          renderOnlyPageLengthChange={false}
          style={{}}
          className="shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-[20px] overflow-hidden"
        >
          {/* ── COVER ── */}
          <div className={pageCls}>
            <div className="w-full h-full bg-white flex flex-col items-center justify-center relative overflow-hidden">
              {/* Corner dots */}
              <div className="absolute top-3 left-3 md:top-4 md:left-4 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-pink-200" />
              <div className="absolute top-3 right-3 md:top-4 md:right-4 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-pink-200" />
              <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-pink-200" />
              <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-pink-200" />

              {/* Heart centered */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-pink-500 mb-6 md:mb-8"
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="md:w-14 md:h-14">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>

              {/* Swipe hint */}
              <motion.p
                animate={{ opacity: [0.2, 0.7, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-1.5 text-[8px] md:text-[9px] tracking-widest uppercase text-gray-400"
              >
                drag corner to open
              </motion.p>
            </div>
          </div>

          {/* ── PAGE 1 (spread 1 – left): photo[0] ── */}
          <div className={pageCls}>
            <div className="relative w-full h-full bg-white p-2 md:p-3">
              <div className="relative w-full h-full rounded-lg md:rounded-xl overflow-hidden border border-pink-100">
                <Image src={photos[0]} alt="Memory 1" fill unoptimized sizes="50vw" className="object-cover" />
              </div>
            </div>
          </div>

          {/* ── PAGE 2 (spread 1 – right): photo[1] ── */}
          <div className={pageCls}>
            <div className="relative w-full h-full bg-white p-2 md:p-3">
              <div className="relative w-full h-full rounded-lg md:rounded-xl overflow-hidden border border-pink-100">
                <Image src={photos[1]} alt="Memory 2" fill unoptimized sizes="50vw" className="object-cover" />
              </div>
            </div>
          </div>

          {/* ── PAGE 3 (spread 2 – left): photo[2] ── */}
          <div className={pageCls}>
            <div className="relative w-full h-full bg-white p-2 md:p-3">
              <div className="relative w-full h-full rounded-lg md:rounded-xl overflow-hidden border border-pink-100">
                <Image src={photos[2] ?? photos[0]} alt="Memory 3" fill unoptimized sizes="50vw" className="object-cover" />
              </div>
            </div>
          </div>

          {/* ── PAGE 4 (spread 2 – right): photo[3] ── */}
          <div className={pageCls}>
            <div className="relative w-full h-full bg-white p-2 md:p-3">
              <div className="relative w-full h-full rounded-lg md:rounded-xl overflow-hidden border border-pink-100">
                <Image src={photos[3] ?? photos[1]} alt="Memory 4" fill unoptimized sizes="50vw" className="object-cover" />
              </div>
            </div>
          </div>


          {/* ── BACK COVER ── closing */}
          <div className={pageCls}>
            <motion.div
              initial={{ opacity: 1 }}
              animate={currentPage >= 7 ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full bg-gradient-to-b from-white to-pink-50 flex flex-col items-center justify-center gap-3"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-pink-300"
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
              <p className="text-xs text-pink-300 italic" style={{ fontFamily: "var(--font-cursive)" }}>
                With love, always.
              </p>
            </motion.div>
          </div>
        </HTMLFlipBook>

        {/* ── Swipe hint below book ─────────────────────────────────── */}
        <motion.p
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-[10px] tracking-widest uppercase text-gray-400/60"
        >
          {currentPage === 0 ? "tap or drag the page corner →" : currentPage >= 5 ? "✨" : "flip for more →"}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
