"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  Layers,
  Activity,
  GitBranch,
  ShieldCheck,
  Zap,
  Route,
  CheckCircle2,
} from "lucide-react";

export default function DiagramStudioSection() {
  const [activeTab, setActiveTab] = useState<"saas" | "rag" | "erd" | "k8s">("saas");

  const previews = {
    saas: {
      title: "Microservices Architecture",
      subtitle: "Cloudflare Edge → Envoy Gateway → Go Microservices → PostgreSQL & Redis",
      badge: "System Architecture",
      nodes: [
        { title: "Cloudflare Edge", tech: "WAF & CDN", color: "border-blue-500/40 bg-blue-500/10 text-blue-300" },
        { title: "Envoy Gateway", tech: "mTLS Routing", color: "border-violet-500/40 bg-violet-500/10 text-violet-300" },
        { title: "Auth & Billing", tech: "Go / gRPC", color: "border-indigo-500/40 bg-indigo-500/10 text-indigo-300" },
        { title: "Redis Cache", tech: "Sub-ms Cache", color: "border-rose-500/40 bg-rose-500/10 text-rose-300" },
        { title: "Postgres Primary", tech: "ACID DB", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
      ],
    },
    rag: {
      title: "Enterprise AI & RAG Pipeline",
      subtitle: "Unstructured Docs → Semantic Vector Store → LangChain Agents → Claude 3.5 Sonnet",
      badge: "AI Pipeline",
      nodes: [
        { title: "Document Lake", tech: "S3 PDF Blobs", color: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
        { title: "Chunking Worker", tech: "Token Splitter", color: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
        { title: "Vector Database", tech: "Pinecone / Qdrant", color: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300" },
        { title: "RAG Agent", tech: "Query Rewriting", color: "border-violet-500/40 bg-violet-500/10 text-violet-300" },
        { title: "LLM Reasoning", tech: "Claude / Gemini", color: "border-indigo-500/40 bg-indigo-500/10 text-indigo-300" },
      ],
    },
    erd: {
      title: "Relational Database Schema (ERD)",
      subtitle: "Normalized 3NF Entities with Primary & Foreign Key Cardinalities",
      badge: "Database ERD",
      nodes: [
        { title: "users (PK id)", tech: "email, pass, role", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
        { title: "orders (FK user_id)", tech: "total, status, curr", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
        { title: "order_items", tech: "product_id, qty", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
        { title: "products (PK id)", tech: "sku, stock, price", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
        { title: "payments", tech: "stripe_charge_id", color: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300" },
      ],
    },
    k8s: {
      title: "Kubernetes Delivery Topology",
      subtitle: "Git Push → SonarQube Security → Multi-arch Docker → ArgoCD Canary Rollout",
      badge: "CI/CD Pipeline",
      nodes: [
        { title: "Git Push", tech: "GitHub Webhook", color: "border-blue-500/40 bg-blue-500/10 text-blue-300" },
        { title: "Unit Tests", tech: "Jest / Vitest", color: "border-indigo-500/40 bg-indigo-500/10 text-indigo-300" },
        { title: "Trivy CVE Gate", tech: "Zero Vulns", color: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
        { title: "Docker Build", tech: "ECR Push", color: "border-violet-500/40 bg-violet-500/10 text-violet-300" },
        { title: "Canary 10%", tech: "Argo Rollouts", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" },
      ],
    },
  };

  const currentPreview = previews[activeTab];

  return (
    <motion.section
      id="diagram-studio"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 md:py-32 bg-[#000000] relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#FF9367]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#A987F8]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9367]/10 border border-[#FF9367]/30 text-xs font-mono text-[#FF9367] tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Eraser.io Inspired Architecture Workspace</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#fafaf9]">
              Architecture Designed in{" "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
                Plain English.
              </span>
            </h2>

            <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-mono">
              Describe systems in conversational English, connect GitHub repos, or paste SQL schemas.
              AI generates fully interactive architectural topologies with visual editing,
              two-way Diagram-as-Code sync, and blast-radius failure simulations.
            </p>
          </div>

          <Link
            href="/diagram-studio"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black text-xs font-mono uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] group whitespace-nowrap self-start md:self-auto"
          >
            <span>Launch Diagram Studio</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Sparkles, color: "text-[#FF9367]", label: "12 Diagram Types", desc: "Microservices, Cloud AWS, ERD, Sequence, UML, BPMN, DFD, Mind Maps" },
            { icon: Code2, color: "text-[#D7AFFF]", label: "Diagram as Code", desc: "JSON schema & Mermaid DSL with real-time 2-way synchronized editing" },
            { icon: GitBranch, color: "text-[#38bdf8]", label: "Git Auto-Mapping", desc: "Analyze repositories, detect models, Prisma schemas & API routes" },
            { icon: Activity, color: "text-[#34d399]", label: "Blast Radius Simulator", desc: "Simulate service outages to model downstream cascading degradations" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-4 rounded-xl bg-[#0d0e12] border border-white/[0.08] hover:border-white/20 transition-all duration-300 space-y-1.5"
            >
              <div className={`flex items-center gap-2 ${item.color}`}>
                <item.icon className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider font-mono">{item.label}</span>
              </div>
              <div className="text-xs text-neutral-400 font-mono leading-relaxed">
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Workspace Showcase Box with Memorable Rim Light */}
        <div className="rounded-2xl bg-[#0d0e12] border border-white/[0.1] shadow-2xl overflow-hidden backdrop-blur-xl memorable-rim-light">
          {/* Top Tab Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#08090c] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold text-neutral-400">Preset Topology:</span>
              <div className="flex items-center gap-1 bg-black/60 border border-white/[0.08] p-1 rounded-lg text-xs font-mono">
                {(["saas", "rag", "erd", "k8s"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === tab
                        ? "bg-white text-black font-semibold shadow-sm"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {tab === "saas" && "Microservices"}
                    {tab === "rag" && "AI RAG Pipeline"}
                    {tab === "erd" && "Database ERD"}
                    {tab === "k8s" && "CI/CD Delivery"}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/diagram-studio"
              className="text-xs font-mono text-[#D7AFFF] hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Open in Full Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Topology Display */}
          <div className="p-8 bg-[#000000] relative overflow-hidden">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-base font-bold text-[#fafaf9]">{currentPreview.title}</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FF9367]/15 text-[#FF9367] border border-[#FF9367]/30">
                  {currentPreview.badge}
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono">{currentPreview.subtitle}</p>
            </div>

            {/* Simulated Live Connected Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 relative">
              {currentPreview.nodes.map((n, idx) => (
                <motion.div
                  key={`${activeTab}-${idx}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className={`p-4 rounded-xl border backdrop-blur-md space-y-2 relative shadow-lg ${n.color}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-mono opacity-60">Tier 0{idx + 1}</span>
                  </div>
                  <div className="font-semibold text-xs text-[#fafaf9] truncate">{n.title}</div>
                  <div className="text-[10px] font-mono opacity-80 truncate">{n.tech}</div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Controls Bar */}
            <div className="mt-8 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 font-mono">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Real-time Layout Engine</span>
                </span>
                <span className="text-neutral-600">·</span>
                <span>Zoom &amp; Pan Active</span>
                <span className="text-neutral-600">·</span>
                <span>Export SVG / PNG / PDF / JSON</span>
              </div>

              <Link
                href="/diagram-studio"
                className="px-4 py-2 rounded-lg bg-[#14161d] hover:bg-white hover:text-black border border-white/[0.1] text-xs font-semibold text-[#fafaf9] transition-all"
              >
                Customize this diagram &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

