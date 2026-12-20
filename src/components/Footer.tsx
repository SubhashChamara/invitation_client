"use client";

import {
  WEDDING_DATE_DISPLAY,
  VENUE_NAME,
  VENUE_HALL,
  HOMECOMING_DATE_DISPLAY,
  HOMECOMING_VENUE_NAME,
  HOMECOMING_VENUE_HALL,
  BRIDE_NAME,
  GROOM_NAME,
} from "@/lib/constants";

export default function Footer({ eventType }: { eventType?: string }) {
  const isHomecoming = eventType === "homecoming";
  const date = isHomecoming ? HOMECOMING_DATE_DISPLAY : WEDDING_DATE_DISPLAY;
  const venue = isHomecoming ? HOMECOMING_VENUE_NAME : VENUE_NAME;
  const hall = isHomecoming ? HOMECOMING_VENUE_HALL : VENUE_HALL;
  const hashTag = isHomecoming
    ? `#${GROOM_NAME}${BRIDE_NAME}Homecoming`
    : `#${BRIDE_NAME}${GROOM_NAME}Wedding`;

  return (
    <footer
      className="w-full text-center px-5 pt-2 pb-9"
      style={{ background: "#1F3D36", color: "#F5EEE3" }}
    >
      <div
        className="font-sans tracking-[0.06em]"
        style={{ fontSize: "13px", color: "#C9A66B" }}
      >
        {hashTag}
      </div>
      <small
        className="block mt-7 font-sans"
        style={{ fontSize: "11px", opacity: 0.55 }}
      >
        {date} · {hall}, {venue}
      </small>
    </footer>
  );
}
