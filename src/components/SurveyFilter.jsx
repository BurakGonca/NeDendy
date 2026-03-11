import React from "react";

export default function SurveyFilter({ surveys, selected, onChange, scrolled }) {
  return (
    <div>
      <label
        className={`block text-xs font-semibold mb-1 transition-colors duration-300 ${
          scrolled ? "text-gray-700" : "text-teal-100"
        }`}
      >
        Anket Seç
      </label>

      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 min-w-52 shadow-sm transition-all duration-300 ${
          scrolled
            ? "bg-white border-gray-300 text-gray-800 focus:ring-teal-300"
            : "bg-white border-0 text-gray-700 focus:ring-white"
        }`}
      >
        <option value="all">Tümü ({surveys.length} anket)</option>
        {surveys.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}