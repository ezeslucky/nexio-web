import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Security & Privacy Architecture | Nexio",
  description:
    "Learn about Nexio's local-first security architecture, zero-telemetry options, self-hosted compliance, and end-to-end data privacy.",
  alternates: {
    canonical: "https://www.technexio.me/security",
  },
};

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#fafaf9] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 strand-container max-w-4xl">
        <div className="mb-10">
          <div className="text-xs font-mono tracking-widest text-indigo-400 uppercase font-semibold mb-2">
            TRUST &amp; ARCHITECTURE
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#fafaf9] mb-4">
            Security &amp; Privacy First
          </h1>
          <p className="text-base text-[#a6a09b] leading-relaxed">
            Nexio is engineered from the ground up to ensure your confidential documents, codebase snippets, and proprietary workflows remain strictly under your control.
          </p>
        </div>

        <div className="space-y-8 text-sm text-[#a6a09b] leading-relaxed">
          <div className="p-6 rounded-2xl bg-[#141210] border border-[#292524]">
            <h2 className="text-xl font-bold text-[#fafaf9] mb-3">Local-First Storage</h2>
            <p>
              Unlike traditional cloud-only tools that store all your keystrokes on remote multi-tenant servers, Nexio stores your workspaces locally in embedded SQLite databases on your hard drive. If your internet connection goes down, your data remains 100% accessible and editable.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141210] border border-[#292524]">
            <h2 className="text-xl font-bold text-[#fafaf9] mb-3">Private Local AI Models</h2>
            <p>
              You can connect Nexio to local LLM providers like Ollama, LM Studio, or vLLM running on your local machine or private network. When using local models, zero prompt tokens or context data leave your environment.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141210] border border-[#292524]">
            <h2 className="text-xl font-bold text-[#fafaf9] mb-3">Self-Hosted Isolation</h2>
            <p>
              For enterprises with strict compliance requirements (HIPAA, SOC 2, GDPR), Nexio can be self-hosted in your private AWS, GCP, Azure, or on-premise infrastructure via Docker with zero telemetry and complete network isolation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141210] border border-[#292524]">
            <h2 className="text-xl font-bold text-[#fafaf9] mb-3">Cryptographic Sync</h2>
            <p>
              When utilizing peer-to-peer or cloud sync, data is encrypted in transit using TLS 1.3 and reconciled deterministically using state-based CRDT algorithms without server-side decryption bottlenecks.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
