import React from "react";
import Image from "next/image";

interface NexioLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showWordmark?: boolean;
}

export default function NexioLogo({
  className = "",
  size = "md",
  showWordmark = true,
}: NexioLogoProps) {
  const sizeMap = {
    sm: { icon: 24, text: "text-lg" },
    md: { icon: 30, text: "text-xl" },
    lg: { icon: 38, text: "text-2xl" },
    xl: { icon: 48, text: "text-3xl" },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 font-sans perspective-1200 ${className}`}>
      {/* Official Nexio Pinwheel / Aperture Icon from User Logo */}
      <div className="relative flex items-center justify-center flex-shrink-0 preserve-3d">
        <Image
          src="/logo.png"
          alt="Nexio"
          width={currentSize.icon}
          height={currentSize.icon}
          className="rounded-lg object-contain shadow-[0_6px_16px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:[transform:perspective(500px)_rotateY(16deg)_rotateX(10deg)_translateZ(8px)_scale(1.08)]"
          priority
        />
      </div>

      {showWordmark && (
        <span
          className={`font-semibold tracking-[-0.03em] text-[#1c1917] flex items-center transition-transform duration-300 group-hover:[transform:translateZ(4px)] ${currentSize.text}`}
        >
          Nexio
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500 ml-1 mb-0.5 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
        </span>
      )}
    </div>
  );
}
