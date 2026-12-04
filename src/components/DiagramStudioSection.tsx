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

import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
  Float3D,
  DepthGridBackdrop,
} from "./Motion3D";

export default function DiagramStudioSection() {
  const [activeTab, setActiveTab] = useState<"saas" | "rag" | "erd" | "k8s">("saas");

  const previews = {
    saas: {
      title: "Microservices Architecture",
      subtitle: "Cloudflare Edge → Envoy Gateway → Go Microservices → PostgreSQL & Redis",
      badge: "System Architecture",
      nodes: [
        { title: "Cloudflare Edge", tech: "WAF & CDN", color: "border-orange-300 bg-orange-50 text-[#1c1917]" },
        { title: "Envoy Gateway", tech: "mTLS Routing", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
        { title: "Auth & Billing", tech: "Go / gRPC", color: "border-orange-300 bg-[#fff7ed] text-[#1c1917]" },
        { title: "Redis Cache", tech: "Sub-ms Cache", color: "border-rose-300 bg-rose-50 text-[#1c1917]" },
        { title: "Postgres Primary", tech: "ACID DB", color: "border-emerald-300 bg-emerald-50 text-[#1c1917]" },
      ],
    },
    rag: {
      title: "Enterprise AI & RAG Pipeline",
      subtitle: "Unstructured Docs → Semantic Vector Store → LangChain Agents → Claude 3.5 Sonnet",
      badge: "AI Pipeline",
      nodes: [
        { title: "Document Lake", tech: "S3 PDF Blobs", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
        { title: "Chunking Worker", tech: "Token Splitter", color: "border-orange-300 bg-orange-50 text-[#1c1917]" },
        { title: "Vector Database", tech: "Pinecone / Qdrant", color: "border-orange-300 bg-[#fff7ed] text-[#1c1917]" },
        { title: "RAG Agent", tech: "Query Rewriting", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
        { title: "LLM Reasoning", tech: "Claude / Gemini", color: "border-orange-400 bg-orange-100/70 text-[#1c1917]" },
      ],
    },
    erd: {
      title: "Relational Database Schema (ERD)",
      subtitle: "Normalized 3NF Entities with Primary & Foreign Key Cardinalities",
      badge: "Database ERD",
      nodes: [
        { title: "users (PK id)", tech: "email, pass, role", color: "border-emerald-300 bg-emerald-50 text-[#1c1917]" },
        { title: "orders (FK user_id)", tech: "total, status, curr", color: "border-emerald-300 bg-emerald-50 text-[#1c1917]" },
        { title: "order_items", tech: "product_id, qty", color: "border-orange-300 bg-orange-50 text-[#1c1917]" },
        { title: "products (PK id)", tech: "sku, stock, price", color: "border-emerald-300 bg-emerald-50 text-[#1c1917]" },
        { title: "payments", tech: "stripe_charge_id", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
      ],
    },
    k8s: {
      title: "Kubernetes Delivery Topology",
      subtitle: "Git Push → SonarQube Security → Multi-arch Docker → ArgoCD Canary Rollout",
      badge: "CI/CD Pipeline",
      nodes: [
        { title: "Git Push", tech: "GitHub Webhook", color: "border-orange-300 bg-orange-50 text-[#1c1917]" },
        { title: "Unit Tests", tech: "Jest / Vitest", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
        { title: "Trivy CVE Gate", tech: "Zero Vulns", color: "border-orange-300 bg-[#fff7ed] text-[#1c1917]" },
        { title: "Docker Build", tech: "ECR Push", color: "border-amber-300 bg-amber-50 text-[#1c1917]" },
        { title: "Canary 10%", tech: "Argo Rollouts", color: "border-emerald-300 bg-emerald-50 text-[#1c1917]" },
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
      className="py-24 md:py-32 bg-gradient-to-b from-[#fff7ed] via-white to-[#ffedd5]/60 relative border-t border-orange-200/70 overflow-hidden"
    >
      <DepthGridBackdrop accentColor="rgba(249, 115, 22, 0.2)" />
      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-xs font-mono text-orange-700 shadow-sm">
              <span>Technical architecture studio</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#1c1917]">
              Architecture designed in{" "}
              <span className="font-serif italic font-normal text-orange-600">
                plain English.
              </span>
            </h2>

            <p className="text-sm md:text-base text-[#57534e] leading-relaxed">
              Describe systems in conversational technical English, connect GitHub repos, or paste SQL schemas.
              AI generates fully interactive architectural topologies with visual editing,
              two-way Diagram-as-Code sync, and blast-radius failure simulations.
            </p>
          </div>

          <Link
            href="/diagram-studio"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-mono font-medium hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/20 transition-all group whitespace-nowrap self-start md:self-auto"
          >
            <span>Launch Diagram Studio</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 preserve-3d">
          {[
            { icon: Layers, label: "12 Diagram Types", desc: "Microservices, Cloud AWS, ERD, Sequence, UML, BPMN, DFD, Mind Maps" },
            { icon: Code2, label: "Diagram as Code", desc: "JSON schema & Mermaid DSL with real-time 2-way synchronized editing" },
            { icon: GitBranch, label: "Git Auto-Mapping", desc: "Analyze repositories, detect models, Prisma schemas & API routes" },
            { icon: Activity, label: "Blast Radius Simulator", desc: "Simulate service outages to model downstream cascading degradations" },
          ].map((item, idx) => (
            <Reveal3D key={idx} delay={idx * 0.08}>
              <Tilt3DCard
                intensity={8}
                glowColor="rgba(251, 146, 60, 0.16)"
                className="h-full p-4 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 transition-colors space-y-1.5"
              >
                <Layer3D z={14} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#1c1917]">
                    <item.icon className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-medium font-mono">{item.label}</span>
                  </div>
                  <div className="text-xs text-[#57534e] leading-relaxed">
                    {item.desc}
                  </div>
                </Layer3D>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Interactive Workspace Showcase Box */}
        <Reveal3D>
        <Tilt3DCard
          intensity={3.5}
          glowColor="rgba(249, 115, 22, 0.14)"
          className="rounded-xl bg-white border border-orange-200/80 overflow-hidden"
        >
          {/* Top Tab Bar */}
          <div className="flex items-center justify-between border-b border-orange-200/70 bg-[#fff7ed] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#78716c]">Preset Topology:</span>
              <div className="flex items-center gap-1 bg-white border border-orange-200/80 p-0.5 rounded-lg text-xs font-mono">
                {(["saas", "rag", "erd", "k8s"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === tab
                        ? "bg-orange-500 text-white font-medium shadow-sm"
                        : "text-[#78716c] hover:text-[#1c1917]"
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
              className="text-xs font-mono text-orange-600 hover:text-orange-700 flex items-center gap-1 transition-colors"
            >
              <span>Open in Full Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Topology Display */}
          <div className="p-6 bg-gradient-to-br from-white via-[#fffaf4] to-[#ffedd5]/55 relative overflow-hidden">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-[#1c1917]">{currentPreview.title}</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-orange-50 text-orange-700 border border-orange-200">
                  {currentPreview.badge}
                </span>
              </div>
              <p className="text-xs text-[#78716c] font-mono">{currentPreview.subtitle}</p>
            </div>

            {/* Simulated Live Connected Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 relative preserve-3d">
              {currentPreview.nodes.map((n, idx) => (
                <Float3D key={`${activeTab}-${idx}`} amplitude={3} duration={5 + idx * 0.4} delay={idx * 0.25}>
                  <motion.div
                    initial={{ opacity: 0, y: 14, rotateX: 12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, scale: 1.03 }}
                    className={`p-3.5 rounded-lg border transition-colors space-y-2 relative node-3d-slab ${n.color}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-mono text-[#78716c]">Tier 0{idx + 1}</span>
                    </div>
                    <div className="font-medium text-xs text-[#1c1917] truncate">{n.title}</div>
                    <div className="text-[11px] font-mono text-[#57534e] truncate">{n.tech}</div>
                  </motion.div>
                </Float3D>
              ))}
            </div>

            {/* Bottom Controls Bar */}
            <div className="mt-6 pt-4 border-t border-orange-200/70 flex flex-wrap items-center justify-between gap-4 text-xs text-[#78716c] font-mono">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-emerald-700">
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
                className="px-3 py-1.5 rounded-md bg-white hover:bg-orange-50 border border-orange-200 text-xs font-medium text-[#1c1917] transition-colors"
              >
                Customize this diagram &rarr;
              </Link>
            </div>
          </div>
        </Tilt3DCard>
        </Reveal3D>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}

