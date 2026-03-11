import React from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const sentiments = [
  { key: "positive", label: "Pozitif",    color: "#16a34a" },
  { key: "negative", label: "Negatif",    color: "#dc2626" },
  { key: "neutral",  label: "Nötr",       color: "#6b7280" },
  { key: "unknown",  label: "Bilinmiyor", color: "#b45309" },
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-lg px-3 py-2 text-sm shadow-lg">
      <p className="font-semibold text-gray-700">{payload[0].payload.label}</p>
      <p className="text-gray-500 mt-0.5">
        Yanıt sayısı: <span className="font-medium text-gray-700">{payload[0].value}</span>
      </p>
    </div>
  );
}

export default function SentimentChart({ data }) {
  const chartData = sentiments.map(({ key, label, color }) => {
    const count = key === "unknown"
      ? data.filter((r) => !r.sentiment?.trim()).length
      : data.filter((r) => r.sentiment === key).length;
    return { key, label, color, count };
  }).filter((d) => d.count > 0);

  const total = data.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* grafik */}
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Duygu Dağılımı</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={chartData} barSize={52} barCategoryGap="15%">
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* genel bakış */}
        <div className="flex-1 flex flex-col justify-center gap-3 max-w-xs">
          <h2 className="text-sm font-semibold text-gray-700 mb-1">Genel Bakış</h2>
          {chartData.map(({ key, label, color, count }) => {
            const pct = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
            return (
              <div key={key} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{label}</span>
                    <span className="font-medium text-gray-700">%{pct}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}