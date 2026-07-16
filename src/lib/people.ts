import people from "../data/people.json";
import { Person } from "../types/person";
import relationships from "../data/relationship.json";
export function getAllPeople() {
  return people;
}

export function getPerson(id: string) {
  return people.find((person) => person.id === id);
}
export function getParents(id: string): Person[] {
  return relationships
    .filter(
      (r) =>
        (r.type === "father" || r.type === "mother") &&
        r.target === id
    )
    .map((r) => getPerson(r.source))
    .filter((p): p is Person => p !== undefined);
}
export function getChildren(id: string): Person[] {
  return relationships
    .filter(
      (r) =>
        (r.type === "father" || r.type === "mother") &&
        r.source === id
    )
    .map((r) => getPerson(r.target))
    .filter((p): p is Person => p !== undefined);
}

export function getSpouses(id: string): Person[] {
  return relationships
    .filter(
      (r) => r.type === "spouse" && r.source === id
    )
    .map((r) => getPerson(r.target))
    .filter((p): p is Person => p !== undefined);
}


export function searchPeople(query: string) : Person[]{
  const q = query.toLowerCase();

  return getAllPeople().filter((person) => {
    return (
      person.name.toLowerCase().includes(q) ||
      person.arabicName?.includes(query)
    );
  });
}
