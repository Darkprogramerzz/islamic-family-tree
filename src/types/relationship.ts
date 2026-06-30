export type RelationshipType =
  | "father"
  | "mother"
  | "spouse"
  | "child"
  | "brother"
  | "sister"
  | "uncle"
  | "aunt"
  | "cousin"
  | "grandfather"
  | "grandmother";

export interface Relationship {
  id: string;

  source: string;
  target: string;

  type: RelationshipType;
}