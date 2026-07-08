"use client";

import { getPerson } from "@/src/lib/people";

type Props = {
  personId?: string;
  open: boolean;
  onClose: () => void;
};

export default function PersonInfo({
  personId,
  open,
  onClose,
}: Props) {
  const person = personId ? getPerson(personId) : null;

  return (
    <div
      className={`

      `}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="font-bold text-xl">
          Information
        </h2>


      </div>

      <div className="p-4 overflow-y-auto h-[calc(100%-70px)]">
        {!person ? (
          <p className="text-gray-500">
            Click a person to view information.
          </p>
        ) : (
          <>
            <h1 className="text-2xl font-bold">
              {person.name}
            </h1>

            <p className="text-gray-500 mt-1">
              {person.id}
            </p>
          </>
        )}
      </div>
      <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid #ddd",
      }}
    >


    </div>
    </div>
  );
}