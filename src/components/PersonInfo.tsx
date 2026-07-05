"use client";

import { getPerson } from "@/src/lib/people";

export default function PersonInfo({
  personId,
  open,
  onClose,
}: {
  personId?: string;
  open: boolean;
  onClose: () => void;
}) {
  const person = personId
    ? getPerson(personId)
    : undefined;

  return (
    <div
      className={`
        absolute top-0 right-0
        h-full w-96 bg-white shadow-2xl
        transition-transform duration-300
        z-50
        ${open ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="font-bold text-lg">
          Information
        </h2>

        <button
          onClick={onClose}
          className="text-xl"
        >
          ✕
        </button>
      </div>

      <div className="p-4">
        {!person ? (
          <p>Click a person to view information.</p>
        ) : (
          <>
            <h1 className="text-2xl font-bold">
              {person.name}
            </h1>

            <p className="mt-4">
              ID: {person.id}
            </p>
          </>
        )}
      </div>
    </div>
  );
}