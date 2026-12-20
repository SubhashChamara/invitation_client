"use client";

import { motion } from "framer-motion";
import { VolumeX, Volume2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { BRIDE_NAME, GROOM_NAME, WEDDING_DATE_DISPLAY } from "@/lib/constants";
import CoupleIllustration from "./CoupleIllustration";

export default function HeroSection({
  brideName = BRIDE_NAME,
  groomName = GROOM_NAME,
  weddingDate = WEDDING_DATE_DISPLAY,
  isActive = false,
  eventType = "wedding",
}: {
  brideName?: string;
  groomName?: string;
  weddingDate?: string;
  isActive?: boolean;
  eventType?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current && isActive) {
      audioRef.current.volume = 0.15;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else if (audioRef.current && !isActive) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const firstName = eventType === "homecoming" ? groomName : brideName;
  const secondName = eventType === "homecoming" ? brideName : groomName;

  return (
    <header
      className="relative w-full overflow-hidden flex flex-col items-center justify-center text-center px-5 pt-10 pb-14"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #2f5f53, #1F3D36 70%)",
        color: "#F5EEE3",
      }}
    >
      <audio ref={audioRef} src="/music.mp3" loop />

      <div
        className="font-serif font-medium tracking-[0.18em]"
        style={{ fontSize: "15px", color: "#C9A66B" }}
      >
        {eventType === "homecoming"
          ? "Our Homecoming Celebration"
          : "We’re getting married"}
      </div>

      <div
        className="relative mx-auto mt-5 mb-1"
        style={{ width: "min(250px, 68vw)" }}
      >
        <CoupleIllustration
          className="w-full block"
          ariaLabel={`Illustration of ${firstName} and ${secondName}`}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="flex flex-col items-center"
      >
        <h1
          className="font-script font-normal leading-none my-1.5"
          style={{ fontSize: "clamp(54px, 17vw, 86px)" }}
        >
          {firstName}
        </h1>
        <div
          className="font-serif font-normal"
          style={{ fontSize: "24px", color: "#C9A66B" }}
        >
          &amp;
        </div>
        <h1
          className="font-script font-normal leading-none my-1.5"
          style={{ fontSize: "clamp(54px, 17vw, 86px)" }}
        >
          {secondName}
        </h1>
        <div
          className="font-serif font-medium mt-3.5 tracking-[0.05em]"
          style={{ fontSize: "20px" }}
        >
          {weddingDate}
        </div>
      </motion.div>

      {/* Floating Music Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute music" : "Play music"}
        className="fixed bottom-6 right-5 z-40 w-11 h-11 rounded-full border flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
        style={{
          background: "rgba(31, 61, 54, 0.85)",
          borderColor: "rgba(201, 166, 107, 0.55)",
          color: "#F5EEE3",
        }}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </motion.button>
    </header>
  );
}
