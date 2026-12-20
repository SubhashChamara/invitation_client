"use client";

import CoupleIllustration from "./CoupleIllustration";

export default function ThankYouSection({
  eventType,
}: {
  eventType?: string;
}) {
  return (
    <section
      className="relative w-full overflow-hidden text-center px-5 pt-16 pb-6"
      style={{ background: "#1F3D36", color: "#F5EEE3" }}
    >
      <CoupleIllustration
        className="block mx-auto mb-3"
        ariaLabel="Couple illustration"
      />
      <div className="max-w-[720px] mx-auto">
        <h2
          className="font-serif font-medium leading-[1.1] m-0"
          style={{
            fontSize: "clamp(32px, 8vw, 44px)",
            color: "#F5EEE3",
          }}
        >
          We can’t wait to celebrate with you!
        </h2>
        <div
          className="mx-auto mt-3.5"
          style={{ width: "56px", height: "1px", background: "#C9A66B" }}
        />
        <p
          className="font-sans leading-[1.7] max-w-[34ch] mx-auto mt-4"
          style={{ fontSize: "14px" }}
        >
          Thank you for being part of our love story. Your presence will make
          our{" "}
          {eventType === "homecoming"
            ? "homecoming celebration"
            : "wedding day"}{" "}
          absolutely perfect.
        </p>
      </div>
    </section>
  );
}
