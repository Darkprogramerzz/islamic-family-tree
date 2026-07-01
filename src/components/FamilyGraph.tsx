"use client";

import { useRouter } from "next/navigation";
import {
  ReactFlow,
  Background,
  Controls,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { buildGraph } from "@/src/lib/graph";

export default function FamilyGraph() {
  const router = useRouter();

  const { nodes, edges } = buildGraph();

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={(_, node) => {
          router.push(`/person/${node.id}`);
        }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}