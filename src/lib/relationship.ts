import relationships from "../data/relationship.json";
import { getPerson } from "./people";

export function getAllRelationships() {
  return relationships;
}

export function getRelationships(id: string) {
  return relationships.filter(
    (r) => r.source === id || r.target === id
  );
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
        (r.source === id || r.target === id)
    )
    .map((r) =>
      getPerson(r.source === id ? r.target : r.source)
    )
    .filter(Boolean);
}

export function getGroupedRelationships(id: string) {
  const grouped: Record<string, ReturnType<typeof getPerson>[]> = {};

  relationships.forEach((relation) => {
    let category = "";
    let relatedPerson = undefined;

    // Incoming relationships (someone -> current person)
    if (relation.target === id) {
      relatedPerson = getPerson(relation.source);

      switch (relation.type) {
        case "father":
          category = "Father";
          break;

        case "mother":
          category = "Mother";
          break;

        case "spouse":
          category = "Spouses";
          break;

        default:
          category =
            relation.type.charAt(0).toUpperCase() +
            relation.type.slice(1);
      }
    }

    // Outgoing relationships (current person -> someone)
    else if (relation.source === id) {
      relatedPerson = getPerson(relation.target);

      switch (relation.type) {
        case "father":
        case "mother":
          category = "Children";
          break;

        case "spouse":
          category = "Spouses";
          break;

        default:
          category =
            relation.type.charAt(0).toUpperCase() +
            relation.type.slice(1);
      }
    }

    if (!relatedPerson) return;

    if (!grouped[category]) {
      grouped[category] = [];
    }

    // Prevent duplicates
    if (
      !grouped[category].some(
        (p) => p && p.id === relatedPerson!.id
      )
    ) {
      grouped[category].push(relatedPerson);
    }
  });

  return grouped;
}