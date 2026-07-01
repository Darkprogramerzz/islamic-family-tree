export type RelationshipType =
  | "father"
  | "mother"
  | "spouse";


export interface Relationship {
  id: string;

  source: string;
  target: string;

  type: RelationshipType;
}