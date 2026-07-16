import relationships from "../data/relationship.json";

export function getAllRelationships() {
  return relationships;
}

export function getRelationships(id: string) {
  return relationships.filter(
    (r) => r.source === id || r.target === id
  );
}
export function getPersonById(id?: string) {
  if (!id) return undefined;
  return people.find((p) => p.id === id);
}

export function getPeopleByIds(ids: string[] = []) {
  return ids
    .map((id) => getPersonById(id))
    .filter(Boolean);
}

export function getChildren(id: string) {
  return relationships
    .filter(
      (r) =>
        (r.type === "father" || r.type === "mother") &&
        r.source === id
    )
    .map((r) => getPerson(r.target))
    .filter(Boolean);
}
export function getSpouses(id: string) {
  return relationships
    .filter(
      (r) =>
        r.type === "spouse" &&
        r.source === id
    )
    .map((r) => getPerson(r.target))
    .filter(Boolean);
}
export function getParents(id: string) {
  return relationships
    .filter(
      (r) =>
        (r.type === "father" || r.type === "mother") &&
        r.target === id
    )
    .map((r) => getPerson(r.source))
    .filter(Boolean);
}