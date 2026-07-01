import {
  getPerson,
  getParents,
  getChildren,
  getSpouses,
} from "@/src/lib/people";

export default async function PersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const person = getPerson(id);

  if (!person) {
    return <h1>Person not found</h1>;
  }

  const parents = getParents(id);
  const spouses = getSpouses(id);
  const children = getChildren(id);

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold">
        {person.name}
      </h1>

      {person.arabicName && (
        <p className="text-xl mt-2">
          {person.arabicName}
        </p>
      )}

      <div className="mt-8">
        <h2 className="text-2xl font-semibold">
          Parents
        </h2>

        <ul className="list-disc ml-6">
          {parents.map((parent) => (
            <li key={parent.id}>
              {parent.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold">
          Spouses
        </h2>

        <ul className="list-disc ml-6">
          {spouses.map((spouse) => (
            <li key={spouse.id}>
              {spouse.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold">
          Children
        </h2>

        <ul className="list-disc ml-6">
          {children.map((child) => (
            <li key={child.id}>
              {child.name}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}