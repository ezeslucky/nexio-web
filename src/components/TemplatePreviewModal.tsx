"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  Zap,
  Bot,
  Layers,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

interface Template {
  id: string;
  category: "all" | "knowledge" | "automation" | "ai";
  title: string;
  description: string;
  trigger: string;
  aiModel: string;
  result: string;
  popular?: boolean;
}

interface TemplatePreviewModalProps {
  template: Template | null;
  onClose: () => void;
}

export default function TemplatePreviewModal({
  template,
  onClose,
}: TemplatePreviewModalProps) {
  const [cloned, setCloned] = useState(false);

  if (!template) return null;

  const handleClone = () => {
    setCloned(true);
    setTimeout(() => {
      setCloned(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/45 backdrop-blur-md perspective-1200">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 12, y: 20 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-2xl rounded-2xl bg-white border border-orange-200 shadow-[0_32px_90px_rgba(194,65,12,0.22)] surface-3d overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-orange-200/70 bg-[#fff7ed]">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-orange-500/10 text-orange-600 border border-orange-500/20">
              <Zap className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#1c1917]">{template.title}</h3>
              <p className="text-[11px] font-mono text-[#57534e]">Template Schema v2.4 · Ready to Clone</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-100"
            aria-label="Close template preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
            {template.description}
          </p>

          {/* Node Pipeline Steps */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#78716c] uppercase tracking-wider">
              Node Pipeline Architecture:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-[#fff7ed] border border-orange-200">
                <div className="text-[10px] font-mono text-orange-600 uppercase font-semibold">1. Trigger</div>
                <div className="text-xs font-bold text-[#1c1917] mt-0.5">{template.trigger}</div>
                <div className="text-[11px] text-[#78716c] font-mono mt-1">inbound_event.json</div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-300">
                <div className="text-[10px] font-mono text-amber-700 uppercase font-semibold">2. Processing</div>
                <div className="text-xs font-bold text-[#1c1917] mt-0.5">{template.aiModel}</div>
                <div className="text-[11px] text-amber-800/80 font-mono mt-1">Prompt chaining + Vector</div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-[10px] font-mono text-emerald-700 uppercase font-semibold">3. Destination</div>
                <div className="text-xs font-bold text-[#1c1917] mt-0.5">{template.result}</div>
                <div className="text-[11px] text-emerald-700/80 font-mono mt-1">canvas.renderNode()</div>
              </div>
            </div>
          </div>

          {/* Configuration Parameters */}
          <div className="p-3.5 rounded-xl bg-[#fffaf5] border border-orange-200/80 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between text-[#57534e]">
              <span>Execution Environment:</span>
              <span className="text-emerald-700">Local SQLite / Worker (0 cloud roundtrips)</span>
            </div>
            <div className="flex items-center justify-between text-[#57534e]">
              <span>Retry Policy:</span>
              <span className="text-[#1c1917]">Exponential backoff (3 attempts)</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-5 border-t border-orange-200/70 bg-[#fff7ed]">
          <span className="text-xs font-mono text-[#78716c]">
            License: MIT Open Template
          </span>

          <button
            onClick={handleClone}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md transition-all active:scale-95"
          >
            {cloned ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Cloned to Workspace!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Clone Template to Workspace</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
