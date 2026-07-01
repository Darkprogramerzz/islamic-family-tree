import {
  getPerson,
  getChildren,
  getParents,
  getSpouses
} from "@/src/lib/people";

export default function TestPage() {
  const prophet = getPerson("P001");
  const children = getChildren("P001");
  const spouses = getSpouses("P001");
  const parents = getParents("P001");

  return (
    <main className="p-10">
      <h1>{prophet?.name}</h1>

      <h2>Parents</h2>
      <ul>
        {parents.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>

      <h2>Spouses</h2>
      <ul>
        {spouses.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>

      <h2>Children</h2>
      <ul>
        {children.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </main>
  );
}

