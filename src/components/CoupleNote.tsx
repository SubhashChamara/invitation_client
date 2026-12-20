"use client";

export default function CoupleNote({ eventType }: { eventType?: string }) {
  const noteText =
    eventType === "homecoming"
      ? "Our journey together continues with a celebration of love and new beginnings. It would mean so much to have you there as we celebrate our homecoming. If you need any information or help, we’re just a call or message away."
      : "Our journey together begins with a promise, and it would mean so much to have you there to witness it. We invite you to celebrate love, togetherness and new beginnings as we unite in marriage. If you need any information or help, we’re just a call or message away.";

  return (
    <section
      className="w-full pb-14 px-5 text-center"
      style={{ background: "#F5EEE3", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <div
          className="bg-white rounded-[18px] px-5 py-7 font-serif italic leading-[1.75]"
          style={{
            fontSize: "18px",
            boxShadow: "0 8px 24px rgba(90, 65, 30, 0.08)",
          }}
        >
          {noteText}
        </div>
      </div>
    </section>
  );
}
