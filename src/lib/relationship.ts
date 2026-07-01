import relationships from "../data/relationship.json";

export function getAllRelationships() {
  return relationships;
}

export function getRelationships(id: string) {
  return relationships.filter(
    (r) => r.source === id || r.target === id
  );
}