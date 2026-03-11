import React from "react";

const cards = [
  { key: "all",      label: "Toplam Yanıt", color: "#0d9488", light: "#f0fdfa" },
  { key: "positive", label: "Pozitif",      color: "#16a34a", light: "#f0fdf4" },
  { key: "negative", label: "Negatif",      color: "#dc2626", light: "#fef2f2" },
  { key: "neutral",  label: "Nötr",         color: "#6b7280", light: "#f9fafb" },
  { key: "unknown",  label: "Bilinmiyor",   color: "#b45309", light: "#fffbeb" },
  { key: "risk",     label: "Risk",         color: "#d97706", light: "#fefce8" },
];

function getCount(data, key) {
  if (key === "all")     return data.length;
  if (key === "risk")    return data.filter((r) => r.risk_flag === "t").length;
  if (key === "unknown") return data.filter((r) => !r.sentiment?.trim()).length;
  return data.filter((r) => r.sentiment === key).length;
}

export default function StatsCards({ data, selectedFilter, onFilterClick }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const isSelected = selectedFilter === card.key;
        const count = getCount(data, card.key);

        return (
          <div
            key={card.key}
            onClick={() => onFilterClick(card.key)}
            className="rounded-xl p-3 cursor-pointer transition-all duration-150 hover:shadow-md"
            style={{
              borderLeft: `4px solid ${card.color}`,
              backgroundColor: isSelected ? card.light : "white",
              boxShadow: isSelected
                ? `0 0 0 2px ${card.color}`
                : "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <p className="text-xs font-medium text-gray-400 tracking-wide mb-2">
              {card.label}
            </p>
            <p className="text-2xl font-bold" style={{ color: card.color }}>
              {count}
            </p>
          </div>
        );
      })}
    </div>
  );
}