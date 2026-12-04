"use client";

import React, { useState } from "react";
import {
  FileText,
  Layers,
  Database,
  Presentation,
  Zap,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import NexioLogo from "./NexioLogo";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function ConnectedKnowledgeSection() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const modules = [
    {
      id: "wikis",
      name: "Wikis & Knowledge Bases",
      description: "Hierarchical workspaces with bidirectional backlinks & instant vector search.",
      icon: <BookOpen className="w-5 h-5 text-indigo-400" />,
      tag: "Knowledge Base",
    },
    {
      id: "docs",
      name: "Documents & Rich-Text",
      description: "Block-based linear editing that seamlessly detaches onto whiteboard surfaces.",
      icon: <FileText className="w-5 h-5 text-cyan-400" />,
      tag: "Writing Engine",
    },
    {
      id: "canvas",
      name: "Whiteboards & Spatial Canvas",
      description: "Infinite 2D plane for brainstorming, spatial clustering, and visual diagrams.",
      icon: <Layers className="w-5 h-5 text-violet-400" />,
      tag: "Spatial Canvas",
    },
    {
      id: "databases",
      name: "Relational Databases",
      description: "Multi-view tables, kanbans, calendars, and galleries with custom schema properties.",
      icon: <Database className="w-5 h-5 text-amber-400" />,
      tag: "Structured Data",
    },
    {
      id: "presentations",
      name: "Presentation Slides",
      description: "Present directly from your working documents without exporting to external slide tools.",
      icon: <Presentation className="w-5 h-5 text-rose-400" />,
      tag: "Pitch Decks",
    },
    {
      id: "workflows",
      name: "Visual AI Workflows",
      description: "Node-based automations that listen to events and directly update your canvas.",
      icon: <Zap className="w-5 h-5 text-emerald-400" />,
      tag: "AI Automation",
    },
  ];

  return (
    <section id="connected" className="py-20 md:py-28 bg-gradient-to-b from-[#ffedd5]/60 via-white to-[#fff7ed] relative border-t border-orange-200/70 overflow-hidden">
      <div className="strand-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-18">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-3 flex items-center gap-2">
            <span className="w-3 h-px bg-orange-500" />
            UNIFIED KNOWLEDGE ECOSYSTEM
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Everything connected.{" "}
            <span className="text-gradient-violet">Nothing fragmented.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#57534e] leading-relaxed">
            Stop juggling Notion for docs, Miro for whiteboards, Airtable for data, Pitch for slides, and n8n for automations. Nexio replaces disjointed tools with one cohesive architecture.
          </p>
        </div>

        {/* Central Graphic Nexus & Connected Modules Grid */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 preserve-3d">
          {modules.map((mod, idx) => (
            <Reveal3D key={mod.id} delay={idx * 0.07} className="h-full">
              <Tilt3DCard
                intensity={7}
                float
                floatDelay={idx * 0.35}
                glowColor="rgba(251, 146, 60, 0.18)"
                onMouseEnter={() => setHoveredNode(mod.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className={`h-full p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${
                  hoveredNode === mod.id
                    ? "bg-white border-orange-400 shadow-[0_20px_50px_rgba(249,115,22,0.16)]"
                    : "bg-white/95 border-orange-200/80 hover:border-orange-300"
                }`}
              >
                <Layer3D z={16}>
                  {/* Top Row: Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-[#fff7ed] border border-orange-200 group-hover:border-orange-400 transition-colors node-3d-slab">
                      {mod.icon}
                    </div>
                    <span className="text-[11px] font-mono text-orange-700 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200">
                      {mod.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#1c1917] mb-2 group-hover:text-orange-700 transition-colors">
                    {mod.name}
                  </h3>
                  <p className="text-sm text-[#57534e] leading-relaxed">
                    {mod.description}
                  </p>

                  {/* Connected Line Status */}
                  <div className="mt-5 pt-4 border-t border-orange-100 flex items-center justify-between text-xs font-mono text-[#78716c]">
                    <span className="flex items-center gap-1.5 text-orange-600">
                      <Sparkles className="w-3.5 h-3.5" />
                      Live Synced Node
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform text-[#57534e] group-hover:text-orange-600">
                      →
                    </span>
                  </div>
                </Layer3D>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Unified Architecture Visual Banner */}
        <Reveal3D delay={0.12}>
          <Tilt3DCard intensity={4} glowColor="rgba(249, 115, 22, 0.14)" className="mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-white via-[#fff7ed] to-[#ffedd5]/80 border border-orange-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <NexioLogo size="lg" showWordmark={false} />
              <div>
                <h4 className="text-base font-bold text-[#1c1917]">
                  Zero context-switching. Continuous flow.
                </h4>
                <p className="text-xs sm:text-sm text-[#57534e] mt-0.5">
                  Every document block is accessible by AI workflows; every database entry can be positioned on the infinite canvas.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-[#1c1917] whitespace-nowrap">
              <div className="px-3 py-1.5 rounded-lg bg-white border border-orange-200 flex items-center gap-2 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Single SQLite Core</span>
              </div>
            </div>
          </Tilt3DCard>
        </Reveal3D>
        </PerspectiveStage>
      </div>
    </section>
  );
}
