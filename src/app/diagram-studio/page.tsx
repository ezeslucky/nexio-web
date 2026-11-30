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
    <div className="min-h-screen bg-[#0c0a09] text-[#fafaf9] selection:bg-indigo-600/35 selection:text-white flex flex-col justify-between">
      {/* Sleek Dedicated Studio Header (No Marketing Navbar) */}
      <header className="h-14 border-b border-[#292524] bg-[#0e0d0c]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between z-40 sticky top-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Nexio Home"
          >
            <NexioLogo size="sm" />
          </Link>
          <div className="h-4 w-px bg-[#292524]" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#fafaf9]">
              AI Diagram Studio
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 font-semibold border border-indigo-500/30">
              WORKSPACE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#1a1816] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Nexio</span>
            <span className="sm:hidden">Home</span>
          </Link>
          <Link
            href="/docs"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#1a1816] transition-colors"
          >
            Docs
          </Link>
          <a
            href="https://github.com/ezeslucky/nexio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181614] hover:bg-[#221f1c] border border-[#292524] text-xs font-medium text-[#fafaf9] transition-all"
          >
            <Github className="w-3.5 h-3.5 text-[#a6a09b]" />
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

