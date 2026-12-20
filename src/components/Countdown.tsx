"use client";

import { useState, useEffect } from "react";

export default function Countdown({
  targetDate,
}: {
  targetDate: string;
  eventType?: string;
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = Math.max(0, +new Date(targetDate) - +new Date());
      return {
        days: Math.floor(difference / 864e5),
        hours: Math.floor(difference / 36e5) % 24,
        minutes: Math.floor(difference / 6e4) % 60,
        seconds: Math.floor(difference / 1e3) % 60,
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      className="w-full py-14 px-5 text-center"
      style={{ background: "#FBF7F0", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <h2
          className="font-serif font-medium leading-[1.1] m-0"
          style={{ fontSize: "clamp(32px, 8vw, 44px)" }}
        >
          Counting down to forever
        </h2>
        <div
          className="mx-auto mt-3.5"
          style={{ width: "56px", height: "1px", background: "#C9A66B" }}
        />

        <div className="flex gap-2.5 justify-center mt-6">
          {units.map((u) => (
            <div
              key={u.label}
              className="bg-white rounded-[10px] py-3.5"
              style={{
                width: "70px",
                boxShadow: "0 6px 18px rgba(90, 65, 30, 0.1)",
              }}
            >
              <b
                className="block font-serif font-medium"
                style={{ fontSize: "30px" }}
              >
                {u.value}
              </b>
              <span
                className="font-sans"
                style={{ fontSize: "11px", color: "#4d6a62" }}
              >
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
