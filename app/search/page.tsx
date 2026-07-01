import Link from "next/link";
import { searchPeople } from "@/src/lib/people";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  const results = q ? searchPeople(q) : [];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Search People</h1>

      <form className="mt-6">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search..."
          className="border p-2 rounded w-full"
        />
      </form>

      <ul className="mt-8 space-y-2">
        {results.map((person) => (
          <li key={person.id}>
            <Link href={`/person/${person.id}`}>
              {person.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}