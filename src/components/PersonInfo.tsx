"use client";



import {
  getPerson,
  getParents,
  getChildren,
  getSpouses,
} from "@/src/lib/people";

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

  const parents = getParents(person.id);
  const children = getChildren(person.id);
  const spouses = getSpouses(person.id);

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
      
      <h3>👨 Family</h3>

      <p><strong>Parents</strong></p>
      <ul>
        {parents.map((parent) => (
          <li
            key={parent.id}
            onClick={() => onSelect?.(parent.id)}
            style={{
              cursor: "pointer",
              color: "#2563eb",
              marginBottom: 6,
            }}
          >
            {parent.name}
          </li>
        ))}
      </ul>

      <p><strong>Spouses</strong></p>
      <ul>
        {spouses.map((spouse) => (
          <li
            key={spouse.id}
            onClick={() => onSelect?.(spouse.id)}
            style={{
              cursor: "pointer",
              color: "#2563eb",
              marginBottom: 6,
            }}
          >
            {spouse.name}
          </li>
        ))}
      </ul>

      <p><strong>Children</strong></p>
      <ul>
        {children.map((child) => (
          <li
            key={child.id}
            onClick={() => onSelect?.(child.id)}
            style={{
              cursor: "pointer",
              color: "#2563eb",
              marginBottom: 6,
            }}
          >
            {child.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

