"use client";

import {
  WEDDING_DATE_DISPLAY,
  VENUE_NAME,
  VENUE_HALL,
  VENUE_MAP_URL,
  HOMECOMING_DATE_DISPLAY,
  HOMECOMING_VENUE_NAME,
  HOMECOMING_VENUE_HALL,
  WEDDING_TIME_DISPLAY,
  HOMECOMING_TIME_DISPLAY,
} from "@/lib/constants";

export default function EventCards({
  onLocationClick,
  eventType,
}: {
  onLocationClick?: () => void;
  eventType?: string;
}) {
  const isHomecoming = eventType === "homecoming";
  const hall = isHomecoming ? HOMECOMING_VENUE_HALL : VENUE_HALL;
  const date = isHomecoming ? HOMECOMING_DATE_DISPLAY : WEDDING_DATE_DISPLAY;
  const time = isHomecoming ? HOMECOMING_TIME_DISPLAY : WEDDING_TIME_DISPLAY;
  const venue = isHomecoming ? HOMECOMING_VENUE_NAME : VENUE_NAME;

  const handleClick = () => {
    if (onLocationClick) {
      onLocationClick();
    } else {
      window.open(VENUE_MAP_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      className="w-full pt-2 pb-14 px-5 text-center"
      style={{ background: "#FBF7F0", color: "#1F3D36" }}
    >
      <div
        className="mx-auto mt-7 max-w-[340px] rounded-[18px] px-6 py-7"
        style={{
          background: "#1F3D36",
          color: "#F5EEE3",
          boxShadow: "0 14px 34px rgba(31, 61, 54, 0.3)",
        }}
      >
        <h3
          className="font-serif font-medium m-0 mb-2.5"
          style={{ fontSize: "28px", color: "#C9A66B" }}
        >
          {hall}
        </h3>
        <p className="font-sans my-1" style={{ fontSize: "14px" }}>
          {date}
        </p>
        <p className="font-sans my-1" style={{ fontSize: "14px" }}>
          {time} onwards
        </p>
        <p className="font-sans mt-3 mb-1" style={{ fontSize: "14px" }}>
          <b>{venue}</b>
        </p>
        <button
          type="button"
          onClick={handleClick}
          className="mt-3.5 border-0 rounded-full text-white font-sans font-semibold uppercase tracking-[0.14em] cursor-pointer active:scale-95 transition-transform"
          style={{
            padding: "13px 26px",
            fontSize: "12px",
            background: "linear-gradient(135deg, #d6b67c, #b38e50)",
            boxShadow: "0 6px 16px rgba(155, 120, 60, 0.35)",
          }}
        >
          VIEW LOCATION
        </button>
      </div>
    </section>
  );
}
