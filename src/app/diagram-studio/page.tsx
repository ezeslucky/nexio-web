"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Github, Sparkles } from "lucide-react";
import NexioLogo from "@/components/NexioLogo";
import Footer from "@/components/Footer";
import DiagramStudioWorkspace from "@/components/diagram-studio/DiagramStudioWorkspace";
import InteractiveModal from "@/components/InteractiveModal";

export default function DiagramStudioPage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] selection:bg-[#38bdf8]/20 selection:text-white flex flex-col justify-between">
      {/* Sleek Dedicated Studio Header (No Marketing Navbar) */}
      <header className="h-12 border-b border-white/[0.08] bg-[#07080d] px-4 sm:px-6 flex items-center justify-between z-40 sticky top-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Nexio Home"
          >
            <NexioLogo size="sm" />
          </Link>
          <div className="h-4 w-px bg-white/[0.08]" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#eef0f5]">
              AI Diagram Studio
            </span>
            <span className="text-[10px] font-mono px-2 py-0.2 rounded-md bg-[#1a1e28] text-[#a3a9b8] border border-white/[0.08]">
              Workspace
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-[#7a8296] hover:text-[#eef0f5] hover:bg-[#11141c] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Nexio</span>
            <span className="sm:hidden">Home</span>
          </Link>
          <Link
            href="/docs"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-[#7a8296] hover:text-[#eef0f5] hover:bg-[#11141c] transition-colors"
          >
            Docs
          </Link>
          <a
            href="https://github.com/ezeslucky/nexio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#11141c] hover:bg-[#1a1e28] border border-white/[0.08] text-xs font-mono font-medium text-[#eef0f5] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[#7a8296]" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="flex-1">
        <DiagramStudioWorkspace />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quickstart Modal */}
      <InteractiveModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}

