"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  BRIDE_NAME,
  GROOM_NAME,
  WEDDING_DATE_DISPLAY,
  HOMECOMING_DATE_DISPLAY,
} from "@/lib/constants";
import CoupleIllustration from "./CoupleIllustration";

type Petal = {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: string;
};

export default function CoverPage({
  guestName,
  onOpen,
  eventType = "wedding",
}: {
  guestName: string;
  onOpen: () => void;
  eventType?: string;
}) {
  const [isOpened, setIsOpened] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);
  const timersRef = useRef<number[]>([]);

  const isHomecoming = eventType === "homecoming";
  const firstName = isHomecoming ? GROOM_NAME : BRIDE_NAME;
  const secondName = isHomecoming ? BRIDE_NAME : GROOM_NAME;
  const monogram = `${firstName[0]}&${secondName[0]}`;
  const dateDisplay = isHomecoming
    ? HOMECOMING_DATE_DISPLAY
    : WEDDING_DATE_DISPLAY;
  const invitationText = isHomecoming
    ? "You are invited to the homecoming of"
    : "You are invited to the wedding of";

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnPetals = useCallback(() => {
    const items: Petal[] = Array.from({ length: 26 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      duration: `${3 + Math.random() * 3}s`,
      delay: `${Math.random() * 1.2}s`,
      size: `${6 + Math.random() * 7}px`,
    }));
    setPetals(items);
  }, []);

  const handleSealOpen = useCallback(() => {
    if (isOpened) return;
    setIsOpened(true);
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate(30);
      } catch {
        // Ignore vibration errors
      }
    }
    timersRef.current.push(window.setTimeout(spawnPetals, 2000));
    timersRef.current.push(
      window.setTimeout(() => setIsSettled(true), 3600)
    );
    timersRef.current.push(window.setTimeout(onOpen, 7500));
  }, [isOpened, onOpen, spawnPetals]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSealOpen();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-4 select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #f1e6d2, #e3d3b6 80%)",
      }}
    >
      {/* Falling Gold Petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="env-petal"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Envelope Stage */}
      <div
        className="relative"
        style={{
          width: "min(340px, 88vw)",
          aspectRatio: "3 / 4.4",
          perspective: "1200px",
        }}
      >
        <div
          role="button"
          tabIndex={isOpened ? -1 : 0}
          aria-label="Open the invitation"
          onClick={handleSealOpen}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 cursor-pointer touch-manipulation"
          style={{
            perspective: "900px",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {/* Envelope Back */}
          <div
            className="absolute inset-0 rounded-[6px]"
            style={{
              background: "#173028",
              boxShadow: "0 24px 50px rgba(70, 50, 20, 0.3)",
              opacity: isSettled ? 0 : 1,
              transform: isSettled ? "translateY(40px)" : "translateY(0)",
              transition: "opacity 0.9s, transform 0.9s",
              pointerEvents: isSettled ? "none" : "auto",
            }}
          />

          {/* Sliding Invitation Card */}
          <div
            className="absolute rounded-[4px] flex flex-col items-center justify-center text-center overflow-hidden"
            style={{
              left: "5%",
              right: "5%",
              top: "6%",
              bottom: "6%",
              padding: "12px",
              zIndex: 2,
              background:
                "radial-gradient(circle at 50% 40%, #2f5f53, #1F3D36 70%)",
              color: "#F5EEE3",
              boxShadow: "0 10px 30px rgba(90, 65, 30, 0.25)",
              transform: isSettled
                ? "translateY(0) scale(1.06)"
                : isOpened
                ? "translateY(-62%) scale(1.04)"
                : "translateY(0) scale(1)",
              transition: isSettled
                ? "transform 1s ease"
                : "transform 1.2s cubic-bezier(0.5, 0, 0.2, 1) 1.9s",
            }}
          >
            {/* Inner Gold Frame */}
            <div
              className="absolute rounded-[2px] pointer-events-none"
              style={{
                inset: "10px",
                border: "1px solid #C9A66B",
                opacity: 0.7,
              }}
            />

            <p
              className="relative z-10 font-serif font-medium tracking-[0.14em]"
              style={{ fontSize: "13px", color: "#C9A66B" }}
            >
              {isHomecoming ? "Our Homecoming" : "We’re getting married"}
            </p>

            <CoupleIllustration
              className="relative z-10 block mx-auto my-1"
              ariaLabel={`Illustration of ${firstName} and ${secondName}`}
              transparent
              size={145}
            />

            <h1
              className="relative z-10 font-script font-normal leading-[1.02] m-0"
              style={{ fontSize: "34px" }}
            >
              {firstName}
            </h1>
            <div
              className="relative z-10 font-serif"
              style={{ fontSize: "18px", color: "#C9A66B", margin: "0" }}
            >
              &amp;
            </div>
            <h1
              className="relative z-10 font-script font-normal leading-[1.02] m-0"
              style={{ fontSize: "34px" }}
            >
              {secondName}
            </h1>

            <p
              className="relative z-10 font-serif font-medium mt-1.5"
              style={{ fontSize: "14px" }}
            >
              {dateDisplay}
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen();
              }}
              className="relative z-10 mt-2.5 border-0 rounded-full text-white font-sans font-semibold uppercase tracking-[0.14em] cursor-pointer active:scale-95 transition-transform"
              style={{
                padding: "10px 22px",
                fontSize: "11px",
                background: "linear-gradient(135deg, #d6b67c, #b38e50)",
                boxShadow: "0 6px 16px rgba(155, 120, 60, 0.35)",
              }}
            >
              View Invitation
            </button>
          </div>

          {/* Front Pocket */}
          <div
            className="absolute inset-0 rounded-[6px] pointer-events-none"
            style={{
              zIndex: 3,
              background: "linear-gradient(160deg, #1d3a33, #17302a)",
              clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)",
              opacity: isSettled ? 0 : 1,
              transform: isSettled ? "translateY(40px)" : "translateY(0)",
              transition: "opacity 0.9s, transform 0.9s",
            }}
          />

          {/* Text on Front Pocket */}
          <div
            className="absolute text-center pointer-events-none"
            style={{
              left: "8%",
              right: "8%",
              bottom: "7%",
              zIndex: 3,
              color: "#F5EEE3",
              opacity: isOpened ? 0 : 1,
              transition: "opacity 0.4s",
            }}
          >
            <p
              className="font-serif font-medium m-0 mb-1.5"
              style={{ fontSize: "19px" }}
            >
              Deare {guestName}
            </p>
            <p
              className="font-sans uppercase tracking-[0.2em] m-0"
              style={{ fontSize: "8.5px", color: "#C9A66B" }}
            >
              {invitationText}
            </p>
            <p
              className="font-script leading-[1.1] mt-1 mb-3"
              style={{ fontSize: "32px" }}
            >
              {firstName} &amp; {secondName}
            </p>
           
          </div>

          {/* Outer Flap (closes downward) */}
          <div
            className="absolute left-0 right-0 top-0"
            style={{
              height: "56%",
              zIndex: 4,
              transformOrigin: "top",
              transform: isOpened ? "scaleY(0)" : "scaleY(1)",
              opacity: isSettled ? 0 : 1,
              transition: isSettled
                ? "opacity 0.6s"
                : "transform 0.6s ease-in 0.5s",
              pointerEvents: isSettled ? "none" : "auto",
            }}
          >
            <i
              className="absolute inset-0 block"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                background: "linear-gradient(#2b5148, #1F3D36)",
              }}
            />
          </div>

          {/* Inner Flap (opens upward) */}
          <div
            className="absolute left-0 right-0 bottom-full"
            style={{
              height: "56%",
              zIndex: 1,
              transformOrigin: "bottom",
              transform: isOpened ? "scaleY(1)" : "scaleY(0)",
              opacity: isSettled ? 0 : 1,
              clipPath: "polygon(50% 0, 0 100%, 100% 100%)",
              background: "linear-gradient(#cdb68a, #e9dcc3)",
              transition: isSettled
                ? "opacity 0.6s"
                : "transform 0.6s ease-out 1.1s",
              pointerEvents: "none",
            }}
          />

          {/* Gold Wax Seal */}
          <div
            className="absolute left-1/2"
            style={{
              top: "56%",
              width: "76px",
              height: "76px",
              margin: "-38px 0 0 -38px",
              zIndex: 5,
              opacity: isOpened ? 0 : 1,
              transform: isOpened
                ? "translateY(-26px) scale(1.3) rotate(-10deg)"
                : "none",
              transition:
                "transform 0.7s cubic-bezier(0.3, 0, 0.2, 1), opacity 0.5s 0.2s",
              pointerEvents: "none",
            }}
          >
            <span
              className="absolute inset-0 rounded-full flex items-center justify-center font-script"
              style={{
                fontSize: "27px",
                color: "#5e4520",
                textShadow: "0 1px 0 rgba(255, 255, 255, 0.3)",
                background:
                  "radial-gradient(circle at 35% 30%, #e6c98c, #b48f4f 60%, #8a6a35)",
                boxShadow:
                  "0 4px 10px rgba(0, 0, 0, 0.45), inset 0 0 0 4px rgba(255, 255, 255, 0.12)",
              }}
            >
              {monogram}
            </span>
          </div>
        </div>

        {/* Hint Text */}
        <div
          className="absolute left-0 right-0 text-center font-sans tracking-[0.18em] pointer-events-none"
          style={{
            bottom: "-54px",
            color: "#9c7a42",
            fontSize: "12px",
            opacity: isOpened ? 0 : 1,
            transition: "opacity 0.4s",
          }}
        >
          TAP THE SEAL TO OPEN
          <br />
          <b className="inline-block mt-1.5 font-normal opacity-70 env-pulse">
            &#9993;
          </b>
        </div>
      </div>
    </motion.div>
  );
}
