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
    <div className="min-h-screen bg-white-orange-mix text-[#1c1917] selection:bg-orange-500/20 selection:text-[#1c1917] flex flex-col justify-between">
      {/* Sleek Dedicated Studio Header (No Marketing Navbar) */}
      <header className="h-12 border-b border-orange-200/80 bg-white/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between z-40 sticky top-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Nexio Home"
          >
            <NexioLogo size="sm" />
          </Link>
          <div className="h-4 w-px bg-orange-200" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#1c1917]">
              AI Diagram Studio
            </span>
            <span className="text-[10px] font-mono px-2 py-0.2 rounded-md bg-orange-50 text-orange-700 border border-orange-200">
              Workspace
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-[#57534e] hover:text-[#1c1917] hover:bg-orange-50 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Nexio</span>
            <span className="sm:hidden">Home</span>
          </Link>
          <Link
            href="/docs"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-[#57534e] hover:text-[#1c1917] hover:bg-orange-50 transition-colors"
          >
            Docs
          </Link>
          <a
            href="https://github.com/ezeslucky/nexio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-orange-50 border border-orange-200 text-xs font-mono font-medium text-[#1c1917] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[#78716c]" />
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

