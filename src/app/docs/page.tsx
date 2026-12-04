import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Documentation & Developer SDK | Nexio",
  description:
    "Explore Nexio documentation, quickstart guides, Docker self-hosting instructions, and local-first architecture details.",
  alternates: {
    canonical: "https://www.technexio.me/docs",
  },
};

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white-orange-mix text-[#1c1917] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 strand-container max-w-4xl">
        <div className="mb-10">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-2">
            DEVELOPER DOCUMENTATION
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Getting Started with Nexio
          </h1>
          <p className="text-base text-[#57534e] leading-relaxed">
            Nexio is an open-source, local-first knowledge operating system and AI automation engine. Run it in your browser, desktop app, or self-host in private infrastructure.
          </p>
        </div>

        <div className="space-y-12">
          {/* Quickstart */}
          <section id="quickstart" className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              1-Minute Local Quickstart
            </h2>
            <p className="text-sm text-[#57534e] mb-4">
              Clone the open-source repository and run the local development server with yarn:
            </p>
            <pre className="p-4 rounded-xl bg-[#1c1917] border border-orange-950/20 text-xs font-mono text-amber-300 overflow-x-auto">
{`git clone https://github.com/ezeslucky/nexio.git
cd nexio
yarn install
yarn dev`}
            </pre>
          </section>

          {/* Docker Deployment */}
          <section id="docker" className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Docker Self-Hosting
            </h2>
            <p className="text-sm text-[#57534e] mb-4">
              Deploy your private instance on any cloud VM or homelab with zero external dependencies:
            </p>
            <pre className="p-4 rounded-xl bg-[#1c1917] border border-orange-950/20 text-xs font-mono text-emerald-300 overflow-x-auto">
{`docker run -d \\
  --name nexio-server \\
  -p 3010:3010 \\
  -p 8080:8080 \\
  -v nexio_data:/root/.nexio \\
  ezeslucky/nexio:latest`}
            </pre>
          </section>

          {/* Local-First Architecture */}
          <section id="local-first" className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Local-First CRDT &amp; SQLite Storage
            </h2>
            <p className="text-sm text-[#57534e] leading-relaxed">
              Every document, canvas shape, and database row is persisted immediately to embedded SQLite using Yjs Conflict-Free Replicated Data Types (CRDTs). Reads and writes run in under 1ms with 100% offline functionality. Peer reconciliation happens transparently in the background when network connectivity is restored.
            </p>
          </section>

          {/* Plugins */}
          <section id="plugins" className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Plugin SDK &amp; Node Automation
            </h2>
            <p className="text-sm text-[#57534e] leading-relaxed">
              Extend the Nexio canvas with custom node blocks, Model Context Protocol (MCP) tool integrations, and background automation triggers. Connect local LLMs like Ollama or commercial APIs with full schema validation.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
