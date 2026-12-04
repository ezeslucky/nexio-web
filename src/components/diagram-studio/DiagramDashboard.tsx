"use client";

import React, { useState } from "react";
import { DiagramDocument, DiagramTemplate, DiagramType } from "@/types/diagram";
import { DIAGRAM_TEMPLATES } from "@/lib/diagram/templates";
import { generateDiagramFromPrompt } from "@/lib/diagram/ai-engine";
import {
  PerspectiveStage,
  Tilt3DCard,
  Tilt3DButton,
  Layer3D,
  Reveal3D,
  Float3D,
  DepthGridBackdrop,
} from "@/components/Motion3D";
import {
  Sparkles,
  Plus,
  GitBranch,
  Upload,
  Image as ImageIcon,
  FileCode,
  Search,
  Clock,
  Trash2,
  Copy,
  ArrowRight,
  Database,
  Layers,
  Cpu,
  Route,
  Server,
  Zap,
  CheckCircle2,
  BookOpen,
  Filter,
  FolderTree,
  RefreshCw,
} from "lucide-react";

interface DiagramDashboardProps {
  recentDiagrams: DiagramDocument[];
  onOpenDiagram: (diagram: DiagramDocument) => void;
  onCreateBlank: (type?: DiagramType) => void;
  onOpenImport: (defaultTab?: string) => void;
  onDuplicateDiagram: (id: string) => void;
  onDeleteDiagram: (id: string) => void;
}

export default function DiagramDashboard({
  recentDiagrams,
  onOpenDiagram,
  onCreateBlank,
  onOpenImport,
  onDuplicateDiagram,
  onDeleteDiagram,
}: DiagramDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<DiagramType | "all">("all");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Filter diagrams
  const filteredRecent = recentDiagrams.filter((d) => {
    const matchesSearch =
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedFilter === "all" || d.diagramType === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredTemplates = DIAGRAM_TEMPLATES.filter((tpl) => {
    const matchesSearch =
      tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedFilter === "all" || tpl.category === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  const handleGenerateAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setTimeout(() => {
      const generated = generateDiagramFromPrompt({
        prompt: aiPrompt,
        diagramType: "system-architecture",
      });
      setIsGenerating(false);
      onOpenDiagram(generated);
    }, 600);
  };

  const handleUseTemplate = (tpl: DiagramTemplate) => {
    const newDoc: DiagramDocument = {
      ...tpl.data,
      id: `doc-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
      history: [
        {
          id: `rev-${Date.now()}`,
          timestamp: new Date().toISOString(),
          message: `Created from template: ${tpl.title}`,
          nodesSnapshot: tpl.data.nodes,
          edgesSnapshot: tpl.data.edges,
          groupsSnapshot: tpl.data.groups,
        },
      ],
    };
    onOpenDiagram(newDoc);
  };

  const diagramTypes: Array<{ type: DiagramType | "all"; label: string }> = [
    { type: "all", label: "All Formats" },
    { type: "system-architecture", label: "System Architecture" },
    { type: "cloud-architecture", label: "Cloud Architecture" },
    { type: "flowchart", label: "Flowchart" },
    { type: "sequence", label: "Sequence Diagram" },
    { type: "erd", label: "Entity Relationship (ERD)" },
    { type: "uml-class", label: "UML Class" },
    { type: "bpmn", label: "BPMN Diagram" },
    { type: "network", label: "Network Topology" },
    { type: "data-flow", label: "Data Flow (DFD)" },
    { type: "infrastructure", label: "Infrastructure (K8s)" },
    { type: "mind-map", label: "Mind Map" },
    { type: "user-journey", label: "User Journey" },
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-gradient-to-b from-white/70 via-[#fff8f1]/80 to-[#ffedd5]/50 rounded-3xl my-2 overflow-hidden">
      <DepthGridBackdrop accentColor="rgba(251, 146, 60, 0.2)" className="opacity-65" />

      {/* Workspace Header */}
      <Reveal3D className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-orange-200/70">
        <div>
          <div className="flex items-center gap-2.5">
            <Float3D amplitude={2} duration={5}>
              <div className="p-2 rounded-lg bg-white border border-orange-200 text-orange-600 node-3d-slab">
                <Layers className="w-4 h-4" />
              </div>
            </Float3D>
            <div>
              <h1 className="text-xl md:text-2xl font-normal text-[#1c1917] tracking-tight">
                AI Diagram Studio
              </h1>
              <p className="text-xs text-[#57534e] font-mono">
                Technical diagramming, visual architecture, diagram-as-code &amp; AI synthesis
              </p>
            </div>
          </div>
        </div>

        {/* Global Search & Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#78716c] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diagrams & templates..."
              className="pl-9 pr-4 py-2 bg-white border border-orange-200 rounded-lg text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-orange-400 w-64 font-mono shadow-sm"
            />
          </div>

          <button
            onClick={() => onCreateBlank("system-architecture")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 text-xs font-mono font-medium transition-all hover:-translate-y-0.5 shadow-md shadow-orange-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Diagram</span>
          </button>
        </div>
      </Reveal3D>

      {/* AI Generator Box */}
      <PerspectiveStage perspective={1400}>
      <Reveal3D>
      <Tilt3DCard
        intensity={3}
        enableTilt={false}
        glowColor="rgba(249, 115, 22, 0.14)"
        className="relative z-10 rounded-xl bg-white/95 border border-orange-200/80 p-6 overflow-hidden"
      >
        <Layer3D z={12} className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#fff7ed] border border-orange-200 text-[11px] font-mono text-orange-700">
            <span>Natural language synthesis</span>
          </div>

          <h2 className="text-base md:text-lg font-medium text-[#1c1917]">
            Describe any technical system in plain English
          </h2>

          <form onSubmit={handleGenerateAI} className="flex gap-2 pt-1">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="E.g., Create a microservices architecture with API Gateway, auth service, PostgreSQL, Redis cache, and Kafka queue"
              className="flex-1 bg-[#fffaf5] border border-orange-200 focus:border-orange-400 rounded-lg px-4 py-2.5 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none font-mono"
            />
            <button
              type="submit"
              disabled={!aiPrompt.trim() || isGenerating}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-40 text-white text-xs font-mono font-medium transition-colors whitespace-nowrap shadow-sm"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <span>Generate Diagram</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Quick preset pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#78716c] font-mono">
            <span>Try:</span>
            <button
              onClick={() =>
                setAiPrompt(
                  "High-throughput microservices architecture with API Gateway, auth service, user service, PostgreSQL, Redis cache, and message queue"
                )
              }
              className="hover:text-orange-600 underline"
            >
              Microservices Stack
            </button>
            <span>·</span>
            <button
              onClick={() =>
                setAiPrompt(
                  "Enterprise AI RAG pipeline with document parser, vector database, semantic caching, and LLM reasoning engine"
                )
              }
              className="hover:text-orange-600 underline"
            >
              AI RAG Pipeline
            </button>
            <span>·</span>
            <button
              onClick={() =>
                setAiPrompt(
                  "AWS Multi-AZ Cloud Architecture with Route 53, ALB, Auto-scaling ECS containers, and Aurora PostgreSQL"
                )
              }
              className="hover:text-orange-600 underline"
            >
              AWS Multi-AZ Cloud
            </button>
          </div>
        </Layer3D>
      </Tilt3DCard>
      </Reveal3D>

      {/* Quick Launch & Import Action Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 preserve-3d">
        <Tilt3DButton
          intensity={9}
          glowColor="rgba(249, 115, 22, 0.16)"
          onClick={() => onOpenImport("git")}
          className="p-4 rounded-xl bg-white hover:bg-[#fff7ed] border border-orange-200/80 hover:border-orange-300 text-left transition-colors group"
        >
          <Layer3D z={18}>
            <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200 text-orange-600 w-fit mb-3 node-3d-slab">
              <GitBranch className="w-4 h-4" />
            </div>
            <div className="text-xs font-medium text-[#1c1917]">Connect Git Repo</div>
            <p className="text-[11px] text-[#57534e] mt-0.5">
              Auto-map codebase modules &amp; endpoints
            </p>
          </Layer3D>
        </Tilt3DButton>

        <Tilt3DButton
          intensity={9}
          glowColor="rgba(16, 185, 129, 0.14)"
          onClick={() => onOpenImport("sql")}
          className="p-4 rounded-xl bg-white hover:bg-[#fff7ed] border border-orange-200/80 hover:border-orange-300 text-left transition-colors group"
        >
          <Layer3D z={18}>
            <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200 text-emerald-600 w-fit mb-3 node-3d-slab">
              <Database className="w-4 h-4" />
            </div>
            <div className="text-xs font-medium text-[#1c1917]">SQL Schema to ERD</div>
            <p className="text-[11px] text-[#57534e] mt-0.5">
              Parse CREATE TABLE DDL into diagrams
            </p>
          </Layer3D>
        </Tilt3DButton>

        <Tilt3DButton
          intensity={9}
          glowColor="rgba(245, 158, 11, 0.16)"
          onClick={() => onOpenImport("image")}
          className="p-4 rounded-xl bg-white hover:bg-[#fff7ed] border border-orange-200/80 hover:border-orange-300 text-left transition-colors group"
        >
          <Layer3D z={18}>
            <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200 text-amber-600 w-fit mb-3 node-3d-slab">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div className="text-xs font-medium text-[#1c1917]">Import Image / Sketch</div>
            <p className="text-[11px] text-[#57534e] mt-0.5">
              Vectorize screenshot using AI vision
            </p>
          </Layer3D>
        </Tilt3DButton>

        <Tilt3DButton
          intensity={9}
          glowColor="rgba(249, 115, 22, 0.16)"
          onClick={() => onOpenImport("terraform")}
          className="p-4 rounded-xl bg-white hover:bg-[#fff7ed] border border-orange-200/80 hover:border-orange-300 text-left transition-colors group"
        >
          <Layer3D z={18}>
            <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200 text-orange-600 w-fit mb-3 node-3d-slab">
              <FileCode className="w-4 h-4" />
            </div>
            <div className="text-xs font-medium text-[#1c1917]">Terraform / YAML</div>
            <p className="text-[11px] text-[#57534e] mt-0.5">
              Import HCL, K8s manifests &amp; Docker
            </p>
          </Layer3D>
        </Tilt3DButton>
      </div>

      {/* Filter Tabs for Diagram Types */}
      <div className="relative z-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-orange-200/70 text-xs">
        {diagramTypes.map((t) => (
          <button
            key={t.type}
            onClick={() => setSelectedFilter(t.type)}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedFilter === t.type
                ? "bg-orange-500 text-white font-semibold shadow-sm"
                : "text-[#57534e] hover:text-[#1c1917] hover:bg-white/80"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Recent Diagrams Section */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-600" />
            <h2 className="text-sm font-semibold text-[#1c1917]">Recent Diagrams</h2>
            <span className="text-xs font-mono text-[#78716c]">
              ({filteredRecent.length})
            </span>
          </div>
        </div>

        {filteredRecent.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white/80 border border-orange-200/80 text-xs text-[#78716c]">
            No diagrams found matching your criteria. Create a new diagram above!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 preserve-3d">
            {filteredRecent.map((doc, idx) => (
              <Reveal3D key={doc.id} delay={idx * 0.05}>
                <Tilt3DCard
                  intensity={7}
                  float
                  floatDelay={idx * 0.25}
                  glowColor="rgba(249, 115, 22, 0.18)"
                  onClick={() => onOpenDiagram(doc)}
                  className="group relative p-4 rounded-xl bg-white hover:bg-[#fffaf5] border border-orange-200/80 hover:border-orange-400 transition-all cursor-pointer space-y-3"
                >
                  <Layer3D z={14} className="space-y-3">
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 pr-2">
                        <div className="font-semibold text-xs text-[#1c1917] group-hover:text-orange-700 transition-colors line-clamp-1">
                          {doc.title}
                        </div>
                        <div className="text-[11px] text-[#57534e] line-clamp-1">
                          {doc.description || "System architecture diagram"}
                        </div>
                      </div>

                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200 shrink-0">
                        {doc.diagramType}
                      </span>
                    </div>

                    {/* Mini Canvas Wireframe Graphic Preview */}
                    <div className="w-full h-24 rounded-lg bg-[#fff7ed] border border-orange-200/70 p-2 relative overflow-hidden flex items-center justify-center">
                      <div className="flex items-center gap-3 opacity-85 group-hover:opacity-100 transition-opacity">
                        {doc.nodes.slice(0, 3).map((n) => (
                          <div
                            key={n.id}
                            className="px-2 py-1.5 rounded bg-white border border-orange-200 text-[9px] text-center font-mono text-[#1c1917] min-w-[65px] node-3d-slab"
                          >
                            <div className="font-bold truncate">{n.title}</div>
                            <div className="text-[8px] text-[#78716c] truncate">
                              {n.category}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer meta & actions */}
                    <div className="flex items-center justify-between text-[10px] text-[#78716c] font-mono pt-1">
                      <span>{doc.nodes.length} Components</span>
                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onDuplicateDiagram(doc.id)}
                          className="p-1 rounded hover:text-orange-600 hover:bg-orange-50 transition-colors"
                          title="Duplicate diagram"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onDeleteDiagram(doc.id)}
                          className="p-1 rounded hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete diagram"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </Layer3D>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        )}
      </div>

      {/* Templates Gallery Section */}
      <div className="relative z-10 space-y-4 pt-6 border-t border-orange-200/70">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-orange-600" />
            <h2 className="text-sm font-semibold text-[#1c1917]">
              Production Architecture Templates
            </h2>
            <span className="text-xs font-mono text-[#78716c]">
              ({filteredTemplates.length})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 preserve-3d">
          {filteredTemplates.map((tpl, idx) => (
            <Reveal3D key={tpl.id} delay={idx * 0.04} className="h-full">
              <Tilt3DCard
                intensity={7.5}
                glowColor="rgba(251, 146, 60, 0.18)"
                className="h-full p-4 rounded-xl bg-white border border-orange-200/80 hover:border-orange-400 transition-all space-y-3 flex flex-col justify-between"
              >
                <Layer3D z={14} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border bg-orange-50 text-orange-700 border-orange-200">
                      {tpl.complexity}
                    </span>
                    <span className="text-[10px] font-mono text-[#78716c]">
                      {tpl.nodeCount} nodes
                    </span>
                  </div>

                  <div className="font-semibold text-xs text-[#1c1917] leading-snug">
                    {tpl.title}
                  </div>

                  <p className="text-[11px] text-[#57534e] line-clamp-2">
                    {tpl.description}
                  </p>
                </Layer3D>

                <Layer3D z={18}>
                  <button
                    onClick={() => handleUseTemplate(tpl)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#fff7ed] hover:bg-orange-500 border border-orange-200 hover:border-orange-500 text-xs font-medium text-[#1c1917] hover:text-white transition-colors"
                  >
                    <span>Use Template</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </Layer3D>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
      </PerspectiveStage>
    </div>
  );
}

