"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { graphNodes, graphEdges } from "@/data/graph-nodes";

const typeColors: Record<string, string> = {
  asean: "#EABA6B",
  policy: "#000022",
  institution: "#6B7280",
  law: "#EABA6B",
  politics: "#000022",
  business: "#9CA3AF",
  youth: "#FBFBFB",
  evidence: "#D1D5DB",
};

const typeBorderColors: Record<string, string> = {
  asean: "#EABA6B",
  policy: "#000022",
  institution: "#6B7280",
  law: "#EABA6B",
  politics: "#000022",
  business: "#9CA3AF",
  youth: "#000022",
  evidence: "#9CA3AF",
};

function buildLayout(nodes: typeof graphNodes, edges: typeof graphEdges) {
  const levels: Record<string, number> = {};
  const visited = new Set<string>();

  function traverse(id: string, level: number) {
    if (visited.has(id)) return;
    visited.add(id);
    levels[id] = Math.max(levels[id] ?? 0, level);
    edges
      .filter((e) => e.source === id)
      .forEach((e) => traverse(e.target, level + 1));
  }

  nodes.filter((n) => n.type === "asean").forEach((n) => traverse(n.id, 0));
  nodes.forEach((n) => {
    if (levels[n.id] === undefined) levels[n.id] = 3;
  });

  const byLevel: Record<number, typeof nodes> = {};
  nodes.forEach((n) => {
    const l = levels[n.id] ?? 3;
    if (!byLevel[l]) byLevel[l] = [];
    byLevel[l].push(n);
  });

  const positioned: { id: string; label: string; type: string; x: number; y: number }[] = [];
  Object.entries(byLevel).forEach(([levelStr, group]) => {
    const level = Number(levelStr);
    const width = 1000;
    const gap = width / (group.length + 1);
    group.forEach((n, i) => {
      positioned.push({
        id: n.id,
        label: n.label,
        type: n.type,
        x: gap * (i + 1),
        y: 80 + level * 120,
      });
    });
  });

  return positioned;
}

export default function KnowledgeGraph() {
  const { initialNodes, initialEdges } = useMemo(() => {
    const layouted = buildLayout(graphNodes, graphEdges);

    const nodes: Node[] = layouted.map((n) => ({
      id: n.id,
      position: { x: n.x - 60, y: n.y },
      data: { label: n.label },
      style: {
        background: n.type === "youth" ? "#FBFBFB" : typeColors[n.type] ?? "#FBFBFB",
        color: n.type === "youth" ? "#000022" : n.type === "evidence" ? "#000022" : "#FBFBFB",
        border: `2px solid ${typeBorderColors[n.type] ?? "#000022"}`,
        padding: "8px 16px",
        fontSize: "12px",
        fontFamily: "IBM Plex Sans, sans-serif",
        fontWeight: 600,
        borderRadius: 0,
        width: 140,
        textAlign: "center" as const,
      },
    }));

    const edges: Edge[] = graphEdges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      style: { stroke: "#000022", strokeWidth: 1 },
      labelStyle: { fontSize: 9, fontFamily: "IBM Plex Sans", fill: "#6B7280" },
      labelBgStyle: { fill: "#FBFBFB", fillOpacity: 0.9 },
      animated: false,
      type: "smoothstep",
    }));

    return { initialNodes: nodes, initialEdges: edges };
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Knowledge Graph
      </h1>
      <p className="mt-2 text-sm text-muted">
        Visualize how laws, policies, institutions, businesses, and youth issues
        connect across ASEAN.
      </p>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3">
        {Object.entries(typeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div
              className="h-3 w-3 border"
              style={{
                backgroundColor: type === "youth" ? "#FBFBFB" : color,
                borderColor: typeBorderColors[type] ?? "#000022",
              }}
            />
            <span className="text-[10px] font-medium capitalize text-muted">
              {type}
            </span>
          </div>
        ))}
      </div>

      {/* Graph */}
      <div className="mt-6 h-[600px] border border-border bg-bg">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          maxZoom={2}
        >
          <Background color="#D1D5DB" gap={20} />
          <Controls />
          <MiniMap
            nodeColor={(n) => typeColors[n.type as string] ?? "#FBFBFB"}
            maskColor="rgba(251, 251, 251, 0.7)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
