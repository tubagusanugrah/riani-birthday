"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import AudioPlayer, { AudioPlayerRef } from "@/components/AudioPlayer";
import SplashScreen from "@/components/SplashScreen";
import Scene2 from "@/components/Scene2";
import Scene3 from "@/components/Scene3";
import Scene5 from "@/components/Scene5";
import Scene7 from "@/components/Scene7";
import StarsBackground from "@/components/StarsBackground";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [scene, setScene] = useState(2);
  const audioRef = useRef<AudioPlayerRef>(null);

  const nextScene = useCallback(() => {
    setScene((prev) => prev + 1);
  }, []);

  const handleEnter = useCallback(() => {
    // Trigger autoplay pada user gesture (klik SplashScreen)
    audioRef.current?.play();
    setEntered(true);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      <StarsBackground />
      <AudioPlayer ref={audioRef} />

      {/* Splash screen sebagai autoplay trigger */}
      <AnimatePresence>
        {!entered && <SplashScreen key="splash" onEnter={handleEnter} />}
      </AnimatePresence>

      {/* Main scenes */}
      <AnimatePresence mode="wait">
        {entered && scene === 2 && <Scene2 key="scene2" onComplete={nextScene} />}
        {entered && scene === 3 && <Scene3 key="scene3" onComplete={nextScene} />}
        {entered && scene === 4 && <Scene5 key="scene5" onComplete={nextScene} />}
        {entered && scene === 5 && <Scene7 key="scene7" />}
      </AnimatePresence>
    </main>
  );
}
