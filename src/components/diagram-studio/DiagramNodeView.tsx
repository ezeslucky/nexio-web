"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  DiagramNode,
  PortPosition,
} from "@/types/diagram";
import {
  Smartphone,
  ShieldCheck,
  Route,
  Lock,
  Users,
  CreditCard,
  ShoppingCart,
  Sparkles,
  Database,
  Layers,
  Zap,
  Cpu,
  Globe,
  Package,
  Server,
  Key,
  HardDrive,
  Laptop,
  Box,
  AlertTriangle,
  Search,
  Send,
  GitCommit,
  CheckCircle2,
  Activity,
} from "lucide-react";

interface DiagramNodeViewProps {
  node: DiagramNode;
  isSelected: boolean;
  isConnectingSource?: boolean;
  isImpactedByBlastRadius?: boolean;
  isFailureSource?: boolean;
  onSelect: (nodeId: string, multiSelect?: boolean) => void;
  onStartConnect: (nodeId: string, handle: PortPosition, e: React.MouseEvent) => void;
  onDoubleClick: (node: DiagramNode) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Smartphone,
  ShieldCheck,
  Route,
  Lock,
  Users,
  CreditCard,
  ShoppingCart,
  Sparkles,
  Database,
  Layers,
  Zap,
  Cpu,
  Globe,
  Package,
  Server,
  Key,
  HardDrive,
  Laptop,
  Box,
  AlertTriangle,
  Search,
  Send,
  GitCommit,
  CheckCircle2,
};

const COLOR_CLASSES: Record<
  string,
  { bg: string; border: string; glow: string; text: string; badge: string }
> = {
  indigo: {
    bg: "bg-white",
    border: "border-orange-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(249,115,22,0.18)]",
    text: "text-orange-600",
    badge: "bg-orange-50 text-orange-700 border-orange-200",
  },
  violet: {
    bg: "bg-[#fffaf5]",
    border: "border-amber-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(245,158,11,0.18)]",
    text: "text-amber-600",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  emerald: {
    bg: "bg-white",
    border: "border-emerald-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(16,185,129,0.16)]",
    text: "text-emerald-600",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  cyan: {
    bg: "bg-white",
    border: "border-sky-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(14,165,233,0.16)]",
    text: "text-sky-600",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
  },
  rose: {
    bg: "bg-white",
    border: "border-rose-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(244,63,94,0.16)]",
    text: "text-rose-600",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
  },
  amber: {
    bg: "bg-[#fff7ed]",
    border: "border-amber-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(245,158,11,0.18)]",
    text: "text-amber-600",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  blue: {
    bg: "bg-white",
    border: "border-blue-300",
    glow: "shadow-[0_14px_30px_-10px_rgba(59,130,246,0.16)]",
    text: "text-blue-600",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  slate: {
    bg: "bg-stone-50",
    border: "border-stone-300",
    glow: "shadow-sm",
    text: "text-stone-600",
    badge: "bg-stone-100 text-stone-700 border-stone-200",
  },
};

export default function DiagramNodeView({
  node,
  isSelected,
  isConnectingSource,
  isImpactedByBlastRadius,
  isFailureSource,
  onSelect,
  onStartConnect,
  onDoubleClick,
}: DiagramNodeViewProps) {
  const colorScheme = COLOR_CLASSES[node.color] || COLOR_CLASSES.indigo;
  const IconComponent = (node.icon && ICON_MAP[node.icon]) || Box;

  // Handles
  const handles: PortPosition[] = ["top", "right", "bottom", "left"];

  const handlePositions: Record<PortPosition, string> = {
    top: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    right: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
    bottom: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    left: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
  };

  return (
    <motion.div
      id={`node-view-${node.id}`}
      initial={{ opacity: 0, scale: 0.92, rotateX: 14 }}
      animate={{
        opacity: 1,
        scale: isSelected ? 1.02 : 1,
        rotateX: 0,
      }}
      whileHover={{ y: -3, scale: isSelected ? 1.02 : 1.015 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      style={{
        x: node.x,
        y: node.y,
        width: `${node.width}px`,
        minHeight: `${node.height}px`,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={`absolute top-0 left-0 group select-none cursor-move transition-shadow duration-200 rounded-xl border backdrop-blur-md node-3d-slab ${
        colorScheme.bg
      } ${
        isFailureSource
          ? "border-rose-500 ring-4 ring-rose-500/35 shadow-[0_0_40px_rgba(244,63,94,0.45)] animate-pulse"
          : isImpactedByBlastRadius
          ? "border-amber-500 ring-2 ring-amber-500/35 shadow-[0_0_30px_rgba(245,158,11,0.35)]"
          : isSelected
          ? "border-orange-500 ring-2 ring-orange-400 shadow-[0_24px_50px_-10px_rgba(249,115,22,0.35)]"
          : `${colorScheme.border} hover:border-orange-400 ${colorScheme.glow}`
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id, e.shiftKey || e.metaKey);
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onDoubleClick(node);
      }}
    >
      {/* Interactive connection handles (hover to reveal) */}
      {handles.map((h) => (
        <div
          key={h}
          className={`absolute ${handlePositions[h]} w-3.5 h-3.5 rounded-full bg-white border-2 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-crosshair z-30 hover:scale-125 hover:bg-orange-500 hover:border-white`}
          title={`Connect from ${h}`}
          onMouseDown={(e) => {
            e.stopPropagation();
            onStartConnect(node.id, h, e);
          }}
        />
      ))}

      {/* Main Node Content */}
      <div className="p-3.5">
        {/* Top meta row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <div
              className={`p-1.5 rounded-lg border bg-[#fff7ed] ${colorScheme.badge}`}
            >
              <IconComponent className={`w-4 h-4 ${colorScheme.text}`} />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#1c1917] tracking-tight line-clamp-1">
                {node.title}
              </div>
              {node.subtitle && (
                <div className="text-[11px] text-[#57534e] line-clamp-1 leading-tight">
                  {node.subtitle}
                </div>
              )}
            </div>
          </div>

          {/* Category Badge */}
          <span
            className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded border ${colorScheme.badge}`}
          >
            {node.category}
          </span>
        </div>

        {/* Technology Tag or Metrics Row */}
        {(node.technology || node.metrics) && (
          <div className="pt-2 mt-2 border-t border-orange-100 flex items-center justify-between text-[10px] font-mono text-[#57534e]">
            <span className="truncate">{node.technology || "Generic"}</span>
            {node.metrics?.latency && (
              <span className="flex items-center gap-1 text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {node.metrics.latency}
              </span>
            )}
          </div>
        )}

        {/* ERD Attributes View (if ERD node) */}
        {node.erdAttributes && node.erdAttributes.length > 0 && (
          <div className="mt-2.5 pt-2 border-t border-orange-100 space-y-1">
            {node.erdAttributes.map((attr, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-[11px] font-mono py-0.5 px-1 rounded hover:bg-orange-50"
              >
                <div className="flex items-center gap-1.5">
                  {attr.isPk && (
                    <span className="text-[9px] font-bold text-amber-700 bg-amber-100 px-1 rounded border border-amber-300">
                      PK
                    </span>
                  )}
                  {attr.isFk && (
                    <span className="text-[9px] font-bold text-orange-700 bg-orange-100 px-1 rounded border border-orange-300">
                      FK
                    </span>
                  )}
                  <span
                    className={
                      attr.isPk
                        ? "text-amber-800 font-semibold"
                        : "text-[#1c1917]"
                    }
                  >
                    {attr.name}
                  </span>
                </div>
                <span className="text-[10px] text-[#78716c]">{attr.type}</span>
              </div>
            ))}
          </div>
        )}

        {/* UML Members View (if UML node) */}
        {node.umlMembers && node.umlMembers.length > 0 && (
          <div className="mt-2.5 pt-2 border-t border-orange-100 space-y-1">
            {node.umlMembers.map((m, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-[11px] font-mono py-0.5 px-1 rounded hover:bg-orange-50 text-[#1c1917]"
              >
                <span
                  className={
                    m.visibility === "+"
                      ? "text-emerald-700 font-bold"
                      : "text-rose-600 font-bold"
                  }
                >
                  {m.visibility}
                </span>
                <span className={m.isMethod ? "italic text-orange-700" : ""}>
                  {m.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Blast Radius Warning Pill */}
      {isFailureSource && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-rose-500 text-white font-mono text-[9px] font-bold tracking-wider uppercase shadow-lg">
          Simulation Source
        </div>
      )}
      {isImpactedByBlastRadius && !isFailureSource && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-500 text-black font-mono text-[9px] font-bold tracking-wider uppercase shadow-lg">
          Cascaded Outage
        </div>
      )}
    </motion.div>
  );
}

