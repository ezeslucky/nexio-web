"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DiagramDocument } from "@/types/diagram";
import {
  downloadSvg,
  downloadPng,
  downloadPdf,
  downloadJson,
  downloadMermaid,
  generateShareLink,
} from "@/lib/diagram/exporter";
import {
  X,
  Share2,
  Download,
  Copy,
  Check,
  FileCode,
  Image as ImageIcon,
  FileText,
  Lock,
  Globe,
  ExternalLink,
} from "lucide-react";

interface DiagramExportModalProps {
  diagram: DiagramDocument;
  isOpen: boolean;
  onClose: () => void;
}

export default function DiagramExportModal({
  diagram,
  isOpen,
  onClose,
}: DiagramExportModalProps) {
  const [permission, setPermission] = useState<"view" | "edit">("view");
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const shareLink = generateShareLink(diagram.id, permission);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/45 backdrop-blur-md perspective-1200">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 12, y: 18 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-xl rounded-2xl bg-white border border-orange-200 shadow-2xl surface-3d overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-orange-100 bg-[#fff7ed]">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-[#1c1917]">
              Export &amp; Share Diagram
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Shareable Link Section */}
          <div>
            <div className="text-xs font-semibold text-[#1c1917] mb-1.5 flex items-center justify-between">
              <span>Shareable Cloud Link</span>
              <div className="flex items-center gap-1 text-[11px] font-mono bg-[#fff7ed] border border-orange-200 p-0.5 rounded-lg">
                <button
                  onClick={() => setPermission("view")}
                  className={`px-2 py-0.5 rounded ${
                    permission === "view"
                      ? "bg-orange-500 text-white font-semibold"
                      : "text-[#57534e] hover:text-[#1c1917]"
                  }`}
                >
                  View-Only
                </button>
                <button
                  onClick={() => setPermission("edit")}
                  className={`px-2 py-0.5 rounded ${
                    permission === "edit"
                      ? "bg-orange-500 text-white font-semibold"
                      : "text-[#57534e] hover:text-[#1c1917]"
                  }`}
                >
                  Can Edit
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <input
                type="text"
                readOnly
                value={shareLink}
                className="flex-1 bg-[#fffaf5] border border-orange-200 rounded-xl px-3 py-2 text-xs font-mono text-[#1c1917] select-all focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-semibold transition-all shadow-md shadow-orange-500/20"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="text-[11px] text-[#78716c] mt-1.5">
              Anyone with this link will have <strong>{permission === "view" ? "read-only access" : "full collaborative edit access"}</strong> to this diagram.
            </p>
          </div>

          {/* Download File Formats */}
          <div>
            <div className="text-xs font-semibold text-[#1c1917] mb-3">
              Download Production Assets
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* SVG Vector */}
              <button
                onClick={() => downloadSvg(diagram)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#fffaf5] hover:bg-[#fff7ed] border border-orange-200 hover:border-orange-400 text-left transition-all group"
              >
                <div className="p-2 rounded-lg bg-orange-50 text-orange-600 group-hover:scale-105 transition-transform">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1c1917]">SVG Vector</div>
                  <div className="text-[10px] text-[#57534e]">Scalable, lossless</div>
                </div>
              </button>

              {/* High-Res PNG */}
              <button
                onClick={() => downloadPng(diagram)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#fffaf5] hover:bg-[#fff7ed] border border-orange-200 hover:border-amber-400 text-left transition-all group"
              >
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 group-hover:scale-105 transition-transform">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1c1917]">High-Res PNG</div>
                  <div className="text-[10px] text-[#57534e]">2x Retina raster</div>
                </div>
              </button>

              {/* PDF Architecture Spec */}
              <button
                onClick={() => downloadPdf(diagram)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#fffaf5] hover:bg-[#fff7ed] border border-orange-200 hover:border-orange-400 text-left transition-all group"
              >
                <div className="p-2 rounded-lg bg-orange-50 text-orange-600 group-hover:scale-105 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1c1917]">PDF Architecture Doc</div>
                  <div className="text-[10px] text-[#57534e]">Printable audit sheet</div>
                </div>
              </button>

              {/* JSON Definition */}
              <button
                onClick={() => downloadJson(diagram)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#fffaf5] hover:bg-[#fff7ed] border border-orange-200 hover:border-emerald-400 text-left transition-all group"
              >
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:scale-105 transition-transform">
                  <FileCode className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1c1917]">JSON Source</div>
                  <div className="text-[10px] text-[#57534e]">Full data schema</div>
                </div>
              </button>
            </div>

            {/* Mermaid Source */}
            <div className="pt-2">
              <button
                onClick={() => downloadMermaid(diagram)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#fffaf5] hover:bg-[#fff7ed] border border-orange-200 text-xs text-[#57534e] hover:text-[#1c1917] transition-colors"
              >
                <span>Download Mermaid DSL (.mmd)</span>
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

