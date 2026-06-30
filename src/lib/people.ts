import people from "../data/people.json";

export function getAllPeople() {
  return people;
}

export function getPerson(id: string) {
  return people.find((p) => p.id === id);
}