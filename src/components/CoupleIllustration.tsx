import Image from "next/image";

export default function CoupleIllustration({
  className = "",
  ariaLabel = "Illustration of Maheshika and Nadir",
  transparent = false,
  size,
}: {
  className?: string;
  ariaLabel?: string;
  transparent?: boolean;
  size?: number;
}) {
  if (transparent) {
    const dim = size ?? 140;
    return (
      <div
        className={`relative mx-auto shrink-0 ${className}`}
        style={{
          width: `${dim}px`,
          height: `${Math.round(dim * 1.08)}px`,
        }}
      >
        <Image
          src="/couple-illustration-nobg.png"
          alt={ariaLabel}
          fill
          className="object-contain"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden mx-auto rounded-t-full border-2 shadow-lg bg-white ${className}`}
      style={{
        borderColor: "#C9A66B",
        aspectRatio: "4 / 4.3",
        width: "100%",
        maxWidth: "240px",
      }}
    >
      <Image
        src="/couple-illustration.jpg"
        alt={ariaLabel}
        fill
        className="object-contain p-1"
        priority
      />
    </div>
  );
}
