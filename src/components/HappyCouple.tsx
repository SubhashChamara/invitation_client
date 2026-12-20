"use client";

import {
  BRIDE_FULL_NAME,
  GROOM_FULL_NAME,
  BRIDE_PARENTS,
  GROOM_PARENTS,
} from "@/lib/constants";

export default function HappyCouple({ eventType }: { eventType?: string }) {
  const first =
    eventType === "homecoming"
      ? {
          name: GROOM_FULL_NAME,
          role: "The groom",
          parents: GROOM_PARENTS,
        }
      : {
          name: BRIDE_FULL_NAME,
          role: "The bride",
          parents: BRIDE_PARENTS,
        };

  const second =
    eventType === "homecoming"
      ? {
          name: BRIDE_FULL_NAME,
          role: "The bride",
          parents: BRIDE_PARENTS,
        }
      : {
          name: GROOM_FULL_NAME,
          role: "The groom",
          parents: GROOM_PARENTS,
        };

  return (
    <section
      className="w-full pt-14 pb-8 px-5 text-center"
      style={{ background: "#F5EEE3", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <h2
          className="font-serif font-medium leading-[1.1] m-0"
          style={{ fontSize: "clamp(32px, 8vw, 44px)" }}
        >
          The happy couple
        </h2>
        <div
          className="mx-auto mt-3.5"
          style={{ width: "56px", height: "1px", background: "#C9A66B" }}
        />

        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8">
          {[first, second].map((person) => (
            <div key={person.name} className="flex-1 max-w-[240px] mx-auto">
              <div
                className="font-script leading-[1.1]"
                style={{ fontSize: "38px" }}
              >
                {person.name}
              </div>
              <p
                className="font-sans leading-[1.6] mt-1.5"
                style={{ fontSize: "12.5px", color: "#3f5f56" }}
              >
                {person.role}
                <br />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
