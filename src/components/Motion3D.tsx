"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  HTMLMotionProps,
} from "framer-motion";

interface PerspectiveStageProps {
  children: React.ReactNode;
  className?: string;
  perspective?: number;
}

export function PerspectiveStage({
  children,
  className = "",
  perspective = 1400,
}: PerspectiveStageProps) {
  return (
    <div
      className={className}
      style={{
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

interface Tilt3DCardProps extends Omit<HTMLMotionProps<"div">, "style"> {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  intensity?: number;
  glowColor?: string;
  enableTilt?: boolean;
  float?: boolean;
  floatDelay?: number;
  depthShadow?: boolean;
}

export function Tilt3DCard({
  children,
  className = "",
  style,
  intensity = 7,
  glowColor = "rgba(251, 146, 60, 0.18)",
  enableTilt = true,
  float = false,
  floatDelay = 0,
  depthShadow = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });

  const rotateY = useTransform(smoothX, [0, 1], [-intensity, intensity]);
  const rotateX = useTransform(smoothY, [0, 1], [intensity, -intensity]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (enableTilt && !prefersReduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
        mouseX.set(px);
        mouseY.set(py);
      }
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    onMouseLeave?.(e);
  };

  const activeTilt = enableTilt && !prefersReduced;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={
        float && !prefersReduced
          ? {
              y: [-3, 3, -3],
            }
          : undefined
      }
      transition={
        float && !prefersReduced
          ? {
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: floatDelay,
            }
          : undefined
      }
      whileHover={activeTilt ? { z: 16, scale: 1.012 } : undefined}
      style={{
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
        rotateX: activeTilt ? rotateX : 0,
        rotateY: activeTilt ? rotateY : 0,
        ...style,
      }}
      className={`relative group/tilt3d ${
        depthShadow ? "surface-3d" : ""
      } ${className}`}
      {...rest}
    >
      {/* Dynamic 3D specular glare highlight */}
      {activeTilt && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/tilt3d:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(420px circle at ${gx} ${gy}, ${glowColor}, transparent 60%)`
            ),
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

interface Tilt3DButtonProps extends Omit<HTMLMotionProps<"button">, "style"> {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  intensity?: number;
  glowColor?: string;
}

export function Tilt3DButton({
  children,
  className = "",
  style,
  intensity = 8,
  glowColor = "rgba(249, 115, 22, 0.2)",
  onMouseMove,
  onMouseLeave,
  ...rest
}: Tilt3DButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 240, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 240, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-intensity, intensity]);
  const rotateX = useTransform(smoothY, [0, 1], [intensity, -intensity]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!prefersReduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
        mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
      }
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    onMouseLeave?.(e);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={!prefersReduced ? { scale: 1.018, y: -2 } : undefined}
      whileTap={!prefersReduced ? { scale: 0.985, y: 0 } : undefined}
      style={{
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
        rotateX: !prefersReduced ? rotateX : 0,
        rotateY: !prefersReduced ? rotateY : 0,
        ...style,
      }}
      className={`relative group/tilt3d surface-3d ${className}`}
      {...rest}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/tilt3d:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(320px circle at ${gx} ${gy}, ${glowColor}, transparent 65%)`
            ),
          }}
        />
      )}
      {children}
    </motion.button>
  );
}

interface Layer3DProps {
  children: React.ReactNode;
  z?: number;
  className?: string;
}

export function Layer3D({ children, z = 22, className = "" }: Layer3DProps) {
  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${z}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  rotateX?: number;
}

export function Reveal3D({
  children,
  className = "",
  delay = 0,
  y = 26,
  rotateX = 11,
}: Reveal3DProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, rotateX, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Float3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amplitude?: number;
  duration?: number;
}

export function Float3D({
  children,
  className = "",
  delay = 0,
  amplitude = 4,
  duration = 6,
}: Float3DProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotateX: [-1.4, 1.4, -1.4],
        rotateY: [1.4, -1.4, 1.4],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      style={{
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DepthGridBackdropProps {
  className?: string;
  accentColor?: string;
}

export function DepthGridBackdrop({
  className = "",
  accentColor = "rgba(251, 146, 60, 0.22)",
}: DepthGridBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Horizon glow */}
      <div
        className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full blur-[110px] opacity-50 animate-pulse-slow"
        style={{ background: accentColor }}
      />
      {/* 3D receding perspective floor */}
      <div
        className="absolute inset-x-[-20%] bottom-[-35%] h-[110%] opacity-30"
        style={{
          perspective: "650px",
        }}
      >
        <div
          className="w-full h-full grid-3d-floor"
          style={{
            transform: "rotateX(68deg)",
            transformOrigin: "center bottom",
            maskImage:
              "radial-gradient(ellipse at center 65%, black 15%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center 65%, black 15%, transparent 72%)",
          }}
        />
      </div>
    </div>
  );
}
