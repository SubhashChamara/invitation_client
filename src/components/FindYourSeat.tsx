"use client";

import {
  VENUE_HOTEL,
  VENUE_HALL,
  HOMECOMING_VENUE_HOTEL,
  HOMECOMING_VENUE_HALL,
} from "@/lib/constants";

type GuestSeatInfo = {
  table?: string;
  seat?: string;
};

export default function FindYourSeat({
  guest,
  eventType,
}: {
  guest: GuestSeatInfo;
  eventType?: string;
}) {
  const hotel = eventType === "homecoming" ? HOMECOMING_VENUE_HOTEL : VENUE_HOTEL;
  const hall = eventType === "homecoming" ? HOMECOMING_VENUE_HALL : VENUE_HALL;

  return (
    <section
      className="w-full pb-14 px-5 text-center"
      style={{ background: "#FBF7F0", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <div
          className="inline-flex gap-7 px-7 py-3.5 rounded-full bg-white"
          style={{ boxShadow: "0 6px 18px rgba(90, 65, 30, 0.1)" }}
        >
          <div>
            <span
              className="block font-sans"
              style={{ fontSize: "11px", color: "#4d6a62" }}
            >
              Table
            </span>
            <b
              className="block font-serif font-medium"
              style={{ fontSize: "22px" }}
            >
              {guest.table || "Unassigned"}
            </b>
          </div>
          <div>
            <span
              className="block font-sans"
              style={{ fontSize: "11px", color: "#4d6a62" }}
            >
              Seat
            </span>
            <b
              className="block font-serif font-medium"
              style={{ fontSize: "22px" }}
            >
              {guest.seat || "Unassigned"}
            </b>
          </div>
        </div>

        <p
          className="font-sans leading-[1.7] max-w-[46ch] mx-auto mt-4"
          style={{ fontSize: "14px", color: "#3f5f56" }}
        >
          We’ve saved a special spot just for you.
          <br />
          {hall}, {hotel}
        </p>
      </div>
    </section>
  );
}
