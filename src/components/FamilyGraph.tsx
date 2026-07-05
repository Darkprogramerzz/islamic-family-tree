"use client";

import {
  ReactFlow,
  Background,
  Controls,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { buildGraph } from "@/src/lib/graph";
import { useEffect } from "react";

function Graph({
  selectedId,
  onSelect,
}: {
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const reactFlow = useReactFlow();
  const { nodes, edges } = buildGraph();

  useEffect(() => {
    if (!selectedId) return;

    reactFlow.fitView({
      nodes: [{ id: selectedId }],
      duration: 800,
      padding: 1,
      maxZoom: 1.8,
    });
  }, [selectedId, reactFlow]);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={(_, node) => {
          onSelect?.(node.id);
        }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default function FamilyGraph({
  selectedId,
  onSelect,
}: {
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <ReactFlowProvider>
        <Graph
          selectedId={selectedId}
          onSelect={onSelect}
        />
      </ReactFlowProvider>
    </div>
  );
}