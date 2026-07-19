"use client";



import {
  getPerson,
  getParents,
  getChildren,
  getSpouses,
} from "@/src/lib/people";
import { getGroupedRelationships } from "../lib/relationship";

type Props = {
  personId?: string;
  open: boolean;
  onClose: () => void;
  onSelect?: (id: string) => void;
};
export default function PersonInfo({
  personId,
  open,
  onClose,
  onSelect,
}: Props) {

  if (!open) return null;

  if (!personId) {
    return (
      <div className="w-96 border-l p-5 bg-white">
        <button onClick={onClose}>✕</button>
        <h2>Click a person</h2>
      </div>
    );
  }

  const person = getPerson(personId);



  if (!person) {
    return (
      <div className="w-96 border-l p-5 bg-white">
        Person not found.
      </div>
    );
  }

  const grouped = getGroupedRelationships(person.id);

  return (
    <div
      style={{
        width: 380,
        padding: 20,
        borderLeft: "1px solid #ddd",
        overflowY: "auto",
        background: "white",
        height: "90%",
      }}
    
    >
      <button
        onClick={onClose}
        style={{ float: "right" }}
      >
        ✕
      </button>
      <h2
        style={{
          fontSize: 28,
          marginBottom: 4,
        }}
      >
        {person.name}
      </h2>

      <p
        style={{
          fontSize: 22,
          color: "#555",
          marginBottom: 12,
        }}
      >
        {person.arabicName}
      </p>
      {person.title && (
        <div
          style={{
            display: "inline-block",
            padding: "6px 12px",
            background: "#2563eb",
            color: "white",
            borderRadius: 8,
            marginBottom: 20,
          }}
        >
          {person.title}
        </div>
      )}

      <hr />
      <h3>👤 Basic Information</h3>

      <p><strong>Gender:</strong> {person.gender}</p>

      <p><strong>Tribe:</strong> {person.tribe ?? "-"}</p>

      <p><strong>Clan:</strong> {person.clan ?? "-"}</p>

      <p><strong>Kunya:</strong> {person.kunya ?? "-"}</p>

        <hr />


      <h3>📅 Life</h3>

      <p>
        <strong>Born:</strong> {person.birthYear ?? "Unknown"}
      </p>

      <p>
        <strong>Died:</strong> {person.deathYear ?? "Unknown"}
      </p>
      <p>
        <strong>Birth Place:</strong>{" "}
        {person.birthPlace ?? "-"}
      </p>

      <p>
        <strong>Death Place:</strong>{" "}
        {person.deathPlace ?? "-"}
      </p>

      <hr />
      <h3>📖 Biography</h3>

      <p>{person.description ?? "No biography available."}</p>

      <hr />
      
      <h3>Relationships</h3>

      {Object.entries(grouped).map(([type, people]) => (
        <div key={type} style={{ marginBottom: 20 }}>
          <h4 style={{ textTransform: "capitalize" }}>
            {type}
          </h4>

          <ul>
            {people.map((person) => (
            <li key={`${type}-${person.id}`}>
              <button
                onClick={() => onSelect?.(person.id)}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  color: "#2563eb",
                  cursor: "pointer",
                  textAlign: "left",
                  font: "inherit",
                }}
              >
                {person.name}
              </button>
            </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

