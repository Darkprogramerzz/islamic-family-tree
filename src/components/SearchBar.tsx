"use client";

import { useState } from "react";
import { searchPeople } from "@/src/lib/people";

export default function SearchBar({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  const [q, setQ] = useState("");

  const results = q ? searchPeople(q) : [];

  return (
    <div className="p-4 bg-white border-b" >
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search a person..."
        className="border p-2 rounded w-full"
      />

      {results.length > 0 && (
        <div className="border mt-2 bg-white rounded">
          {results.map((person) => (
            <button
              key={person.id}
              className="block w-full text-left p-2 hover:bg-gray-100"
              onClick={() => {
                onSelect(person.id);
                setQ("");
              }}
            >
              {person.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}