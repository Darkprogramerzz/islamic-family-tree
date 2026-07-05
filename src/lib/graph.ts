import dagre from "dagre";
import { getAllPeople } from "./people";
import relationships from "../data/relationship.json";
import { getGeneration } from "./generation";

const nodeWidth = 220;
const nodeHeight = 80;

export function buildGraph() {
  const visible = new Set(["P001"]);
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));

  g.setGraph({
    rankdir: "TB",
    ranksep: 120,
    nodesep: 60,
  });

  const nodes = getAllPeople().map((person) => {
    g.setNode(person.id, {
      width: nodeWidth,
      height: nodeHeight,
    });

    return {
      id: person.id,
      data: {
        label: person.name,
      },
      position: { x: 0, y: 0 },
    };
  });

  relationships
    .filter(
      (r) =>
        r.type === "father" ||
        r.type === "mother"
    )
    .forEach((r) => {
      g.setEdge(r.source, r.target);
    });

  dagre.layout(g);

  const layoutedNodes = nodes.map((node, index) => {
    const generation = getGeneration(node.id);
    const position = g.node(node.id);

    return {
      ...node,
      position: {
        x: position?.x ?? (index % 5) * 250,
        y: (generation + 3) * 250,
      },
    };
  });

  const edges = relationships
    .filter(
      (r) =>
        r.type === "father" ||
        r.type === "mother" ||
        r.type === "spouse"
    )
    .map((r, index) => ({
      id: `edge-${index}`,
      source: r.source,
      target: r.target,
      label:r.type,
    }));
    return {
      nodes: layoutedNodes,
      edges,
    };

}
