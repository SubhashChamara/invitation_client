"use client";

import { useEffect, useState } from "react";

type HeartItem = {
  id: number;
  left: string;
  fallDuration: string;
  fallDelay: string;
  swayDuration: string;
  color: string;
  fontSize: string;
  opacity: number;
};

const HEART_COLORS = ["#C9A66B", "#d98f98", "#e9b9b3"];

export default function FloatingElements({
  count = 24,
  active = true,
  eventType: _eventType,
}: {
  count?: number;
  active?: boolean;
  eventType?: string;
}) {
  const [hearts, setHearts] = useState<HeartItem[]>([]);

  useEffect(() => {
    const items: HeartItem[] = Array.from({ length: count }, (_, k) => {
      const duration = 14 + Math.random() * 10;
      return {
        id: k,
        left: `${Math.random() * 96}%`,
        fallDuration: `${duration}s`,
        fallDelay: `${-Math.random() * duration}s`,
        swayDuration: `${4 + Math.random() * 3}s`,
        color: HEART_COLORS[k % 3],
        fontSize: `${10 + Math.random() * 10}px`,
        opacity: 0.5 + Math.random() * 0.3,
      };
    });
    setHearts(items);
  }, [count]);

  if (!active || hearts.length === 0) return null;

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-[7] transition-opacity duration-1000"
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            position: "absolute",
            top: "-24px",
            left: h.left,
            animation: `heart-fall ${h.fallDuration} linear infinite`,
            animationDelay: h.fallDelay,
          }}
        >
          <i
            style={{
              display: "block",
              fontStyle: "normal",
              lineHeight: 1,
              color: h.color,
              fontSize: h.fontSize,
              opacity: h.opacity,
              animation: `heart-sway ${h.swayDuration} ease-in-out infinite alternate`,
            }}
          >
            {"\u2665"}
          </i>
        </span>
      ))}
    </div>
  );
}
