"use client";

export default function WeddingDetailsHeader({
  eventType,
}: {
  eventType?: string;
}) {
  const title =
    eventType === "homecoming" ? "Homecoming details" : "Wedding details";
  const message =
    eventType === "homecoming"
      ? "All the important information you need to celebrate our homecoming with us."
      : "All the important information you need to celebrate our special day with us.";

  return (
    <section
      className="w-full pt-14 pb-2 px-5 text-center"
      style={{ background: "#FBF7F0", color: "#1F3D36" }}
    >
      <div className="max-w-[720px] mx-auto">
        <h2
          className="font-serif font-medium leading-[1.1] m-0"
          style={{ fontSize: "clamp(32px, 8vw, 44px)" }}
        >
          {title}
        </h2>
        <div
          className="mx-auto mt-3.5"
          style={{ width: "56px", height: "1px", background: "#C9A66B" }}
        />
        <p
          className="font-sans leading-[1.7] max-w-[46ch] mx-auto mt-4"
          style={{ fontSize: "14px", color: "#3f5f56" }}
        >
          {message}
        </p>
      </div>
    </section>
  );
}
