"use client";

import {
  Clock,
  Heart,
  Cake,
  Sparkles,
  Wine,
  Users,
  Utensils,
  Car,
} from "lucide-react";

const timelineEvents = [
  { id: 1, time: "18:30", description: "Start", icon: Clock },
  { id: 2, time: "18:45", description: "Couple entrance", icon: Heart },
  { id: 3, time: "18:50", description: "Cake cutting", icon: Cake },
  {
    id: 4,
    time: "18:55",
    description: "Champagne fountain",
    icon: Sparkles,
  },
  { id: 5, time: "19:00", description: "Welcome drinks", icon: Wine },
  { id: 6, time: "19:30", description: "Table rounds", icon: Users },
  { id: 7, time: "20:00", description: "Buffet opens", icon: Utensils },
  { id: 8, time: "23:30", description: "Couple leaves", icon: Car },
];

export default function WeddingTimeline() {
  return (
    <section
      className="w-full py-14 px-5 text-center"
      style={{ background: "#F5EEE3", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <h2
          className="font-serif font-medium leading-[1.1] m-0"
          style={{ fontSize: "clamp(32px, 8vw, 44px)" }}
        >
          Wedding day timeline
        </h2>
        <div
          className="mx-auto mt-3.5"
          style={{ width: "56px", height: "1px", background: "#C9A66B" }}
        />

        <ul className="relative mx-auto mt-8 p-0 max-w-[340px] text-left list-none">
          <div
            className="absolute pointer-events-none"
            style={{
              left: "17px",
              top: "20px",
              bottom: "46px",
              width: "1px",
              background: "#C9A66B",
              opacity: 0.6,
            }}
          />
          {timelineEvents.map((event) => {
            const Icon = event.icon;
            return (
              <li
                key={event.id}
                className="relative"
                style={{ padding: "0 0 26px 56px", minHeight: "62px" }}
              >
                <div
                  className="absolute left-0 top-0 w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "#1F3D36",
                    color: "#C9A66B",
                    boxShadow:
                      "0 0 0 5px #F5EEE3, 0 6px 14px rgba(31, 61, 54, 0.25)",
                  }}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </div>
                <b
                  className="block font-serif font-medium"
                  style={{ fontSize: "23px" }}
                >
                  {event.time}
                </b>
                <span
                  className="font-sans"
                  style={{ fontSize: "13px", color: "#3f5f56" }}
                >
                  {event.description}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
