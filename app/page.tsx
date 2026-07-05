"use client";

import { useState } from "react";
import SearchBar from "@/src/components/SearchBar";
import FamilyGraph from "@/src/components/FamilyGraph";

export default function HomePage() {
  const [selectedId, setSelectedId] =
    useState("P001");

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SearchBar onSelect={setSelectedId} />

      <div
        style={{
          flex: 1,
          minHeight: 0,
        }}
      >
        <FamilyGraph
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </div>
  );
}