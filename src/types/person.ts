export interface Person {
  id: string;

  name: string;
  arabicName?: string;

  gender: "male" | "female";

  birthYear?: number;
  deathYear?: number;

  father?: string;
  mother?: string;

  spouses: string[];
  children: string[];

  tribe?: string;
  clan?: string;

  title?: string;

  description?: string;

  image?: string;
}