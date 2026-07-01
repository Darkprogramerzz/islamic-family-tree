import people from "../data/people.json";
import { Person } from "../types/person";

export function getAllPeople(): Person[] {
  return people as Person[];
}

export function getPerson(id: string): Person | undefined {
  return people.find((p) => p.id === id) as Person | undefined;
}

export function getParents(id: string): Person[] {
  const person = getPerson(id);

  if (!person) return [];

  const parents: Person[] = [];

  if (person.father) {
    const father = getPerson(person.father);
    if (father) parents.push(father);
  }

  if (person.mother) {
    const mother = getPerson(person.mother);
    if (mother) parents.push(mother);
  }

  return parents;
}

export function getChildren(id: string): Person[] {
  const person = getPerson(id);

  if (!person) return [];

  return person.children
    .map((childId) => getPerson(childId))
    .filter((p): p is Person => p !== undefined);
}

export function getSpouses(id: string): Person[] {
  const person = getPerson(id);

  if (!person) return [];

  return (person.spouses ?? [])
    .map((spouseId) => getPerson(spouseId))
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