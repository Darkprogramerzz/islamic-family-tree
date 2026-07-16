"use client";

import { useState } from "react";
import SearchBar from "@/src/components/SearchBar";
import FamilyGraph from "@/src/components/FamilyGraph";
import PersonInfo from "@/src/components/PersonInfo";

export default function HomePage() {
  const [selectedId, setSelectedId] = useState("P001");
  const [panelOpen, setPanelOpen] = useState(false);

  function handleSelect(id: string) {
    setSelectedId(id);
    setPanelOpen(true);
  }

  return (
    <div
      style={{
        width: "100vw",
        height: "95vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setPanelOpen((prev) => !prev)}
          style={{
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {panelOpen ? "☰" : "☰"}
        </button>
        <div style={{ flex: 1 }}>
          <SearchBar onSelect={handleSelect} />
        </div>


      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          minHeight: 0,

        }}
      >
        {panelOpen && (
          <PersonInfo
            personId={selectedId}
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            onSelect={handleSelect}
          />
        )}
        <FamilyGraph
          selectedId={selectedId}
          onSelect={handleSelect}
        />

      </div>


    </div>
  );
}