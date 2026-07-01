import relationships from "../data/relationship.json";

const ROOT_ID = "P001";

export function buildGenerationMap() {
  const generations = new Map<string, number>();

  generations.set(ROOT_ID, 0);

  const queue = [ROOT_ID];

  while (queue.length > 0) {
    const current = queue.shift()!;
    const currentGeneration = generations.get(current)!;

    relationships.forEach((r: any) => {
      if (
        (r.type === "father" || r.type === "mother") &&
        r.source === current
      ) {
        if (!generations.has(r.target)) {
          generations.set(r.target, currentGeneration + 1);
          queue.push(r.target);
        }
      }

      if (
        (r.type === "father" || r.type === "mother") &&
        r.target === current
      ) {
        if (!generations.has(r.source)) {
          generations.set(r.source, currentGeneration - 1);
          queue.push(r.source);
        }
      }
    });
  }

  return generations;
}

const generationMap = buildGenerationMap();

export function getGeneration(id: string): number {
  return generationMap.get(id) ?? 0;
}