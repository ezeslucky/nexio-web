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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-32 bg-[#0b0d14] relative border-t border-white/[0.08] overflow-hidden"
    >
      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#11141c] border border-white/[0.08] text-xs font-mono text-[#a3a9b8]">
              <span>Technical architecture studio</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#eef0f5]">
              Architecture designed in{" "}
              <span className="font-serif italic font-normal text-[#a3a9b8]">
                plain English.
              </span>
            </h2>

            <p className="text-sm md:text-base text-[#a3a9b8] leading-relaxed">
              Describe systems in conversational technical English, connect GitHub repos, or paste SQL schemas.
              AI generates fully interactive architectural topologies with visual editing,
              two-way Diagram-as-Code sync, and blast-radius failure simulations.
            </p>
          </div>

          <Link
            href="/diagram-studio"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#eef0f5] text-[#0b0d14] text-xs font-mono font-medium hover:bg-white transition-colors group whitespace-nowrap self-start md:self-auto"
          >
            <span>Launch Diagram Studio</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Layers, label: "12 Diagram Types", desc: "Microservices, Cloud AWS, ERD, Sequence, UML, BPMN, DFD, Mind Maps" },
            { icon: Code2, label: "Diagram as Code", desc: "JSON schema & Mermaid DSL with real-time 2-way synchronized editing" },
            { icon: GitBranch, label: "Git Auto-Mapping", desc: "Analyze repositories, detect models, Prisma schemas & API routes" },
            { icon: Activity, label: "Blast Radius Simulator", desc: "Simulate service outages to model downstream cascading degradations" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/20 transition-colors space-y-1.5"
            >
              <div className="flex items-center gap-2 text-[#eef0f5]">
                <item.icon className="w-4 h-4 text-[#7a8296]" />
                <span className="text-xs font-medium font-mono">{item.label}</span>
              </div>
              <div className="text-xs text-[#7a8296] leading-relaxed">
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Workspace Showcase Box */}
        <div className="rounded-xl bg-[#07080d] border border-white/[0.08] shadow-sm overflow-hidden">
          {/* Top Tab Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#11141c] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#7a8296]">Preset Topology:</span>
              <div className="flex items-center gap-1 bg-[#07080d] border border-white/[0.08] p-0.5 rounded-lg text-xs font-mono">
                {(["saas", "rag", "erd", "k8s"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === tab
                        ? "bg-[#1a1e28] text-[#eef0f5] font-medium"
                        : "text-[#7a8296] hover:text-[#eef0f5]"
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
              className="text-xs font-mono text-[#38bdf8] hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Open in Full Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Topology Display */}
          <div className="p-6 bg-[#07080d] relative overflow-hidden">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-[#eef0f5]">{currentPreview.title}</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-[#a3a9b8] border border-white/[0.08]">
                  {currentPreview.badge}
                </span>
              </div>
              <p className="text-xs text-[#7a8296] font-mono">{currentPreview.subtitle}</p>
            </div>

            {/* Simulated Live Connected Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 relative">
              {currentPreview.nodes.map((n, idx) => (
                <motion.div
                  key={`${activeTab}-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className="p-3.5 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/20 transition-colors space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-mono text-[#7a8296]">Tier 0{idx + 1}</span>
                  </div>
                  <div className="font-medium text-xs text-[#eef0f5] truncate">{n.title}</div>
                  <div className="text-[11px] font-mono text-[#7a8296] truncate">{n.tech}</div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Controls Bar */}
            <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-[#7a8296] font-mono">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Real-time Layout Engine</span>
                </span>
                <span>·</span>
                <span>Zoom &amp; Pan</span>
                <span>·</span>
                <span>Export SVG / PNG / PDF / JSON</span>
              </div>

              <Link
                href="/diagram-studio"
                className="px-3 py-1.5 rounded-md bg-[#11141c] hover:bg-[#1a1e28] border border-white/[0.08] text-xs font-medium text-[#eef0f5] transition-colors"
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

