"use client";

import { useRef, useState, useImperativeHandle, forwardRef } from "react";
import { config } from "@/config/config";
import { Volume2, VolumeX } from "lucide-react";

type State = "playing" | "muted";

export interface AudioPlayerRef {
  play: () => void;
}

const AudioPlayer = forwardRef<AudioPlayerRef>((_, ref) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<State | null>(null); // null = belum di-trigger

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = false;
      audio.play().catch(() => {});
      setState("playing");
    },
  }));

  const handleClick = () => {
    const audio = audioRef.current;
    if (!audio || state === null) return;

    if (state === "playing") {
      audio.muted = true;
      setState("muted");
    } else {
      audio.muted = false;
      setState("playing");
    }
  };

  // Sebelum musik di-trigger, tombol disembunyikan
  if (state === null) {
    return (
      <audio
        ref={audioRef}
        src={config.musicFile}
        loop
        preload="auto"
        muted
        style={{ display: "none" }}
      />
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={config.musicFile}
        loop
        preload="auto"
        muted
        style={{ display: "none" }}
      />
      <button
        onClick={handleClick}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full glass-pink text-white hover:scale-110 transition-transform"
        aria-label={state === "playing" ? "Mute" : "Unmute"}
        title={state === "playing" ? "Mute" : "Unmute"}
      >
        {state === "playing" && <Volume2 size={20} />}
        {state === "muted" && <VolumeX size={20} />}
      </button>
    </>
  );
});

AudioPlayer.displayName = "AudioPlayer";

export default AudioPlayer;
