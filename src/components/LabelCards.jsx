import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";

const sentimentStyles = {
  positive: { border: "border-green-400", bg: "bg-green-50",  badge: "bg-green-100 text-green-700",  label: "Pozitif"    },
  negative: { border: "border-red-400",   bg: "bg-red-50",    badge: "bg-red-100 text-red-700",      label: "Negatif"    },
  neutral:  { border: "border-gray-400",  bg: "bg-gray-50",   badge: "bg-gray-100 text-gray-600",    label: "Nötr"       },
  unknown:  { border: "border-amber-300", bg: "bg-amber-50",  badge: "bg-amber-100 text-amber-700",  label: "Bilinmiyor" },
};

const actionLabels = {
  watch:     "İzle",
  follow_up: "Takip Et",
  escalate:  "Eskalasyon",
  ignore:    "Yoksay",
};

const themeLabels = {
  process:              "Süreç",
  communication:        "İletişim",
  tools_systems:        "Araçlar",
  team_dynamics:        "Ekip",
  learning_development: "Gelişim",
  leadership:           "Liderlik",
  workload:             "İş Yükü",
};

function formatDate(str) {
  if (!str) return "—";
  const [year, month, day] = str.split(" ")[0].split("-");
  return `${day}.${month}.${year}`;
}

function parseList(str) {
  try { return JSON.parse(str) || []; } catch { return []; }
}

function Card({ row }) {
  const sentiment = row.sentiment?.trim() || "unknown";
  const style     = sentimentStyles[sentiment] || sentimentStyles.unknown;
  const themes    = parseList(row.themes).map((t) => themeLabels[t] || t);
  const tags      = parseList(row.tags);

  return (
    <div className={`border-l-4 rounded-lg p-4 flex flex-col min-h-40 ${style.border} ${style.bg}`}>

      {/* başlık ve duygu etiketi */}
      <div className="flex justify-between items-start mb-2">
        <p className="font-medium text-sm text-gray-800 flex-1 pr-2">
          {row.display_label || row.summary || "—"}
        </p>
        <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${style.badge}`}>
          {style.label}
        </span>
      </div>

      {/* açıklama */}
      {row.display_note
        ? <p className="text-xs text-gray-600 mb-2">{row.display_note}</p>
        : row.summary && <p className="text-xs text-gray-500 italic mb-2">{row.summary}</p>
      }

      {/* temalar */}
      {themes.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {themes.map((t) => (
            <span key={t} className="text-xs bg-white border rounded-full px-2 py-0.5 text-gray-500">{t}</span>
          ))}
        </div>
      )}

      {/* etiketler */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {tags.map((t, i) => (
            <span key={i} className="text-xs bg-white border border-dashed rounded-full px-2 py-0.5 text-gray-400">{t}</span>
          ))}
        </div>
      )}

      {/* alt bilgi satırı */}
      <div className="mt-auto pt-2 border-t border-gray-200 flex flex-wrap gap-3 text-xs text-gray-400">
        <span>📅 {formatDate(row.evaluated_at)}</span>
        <span>Katılımcı: #{row.participant_id || "—"}</span>
        <span>Skor: {parseFloat(row.score || 0).toFixed(2)}</span>
        <span>Güven: %{Math.round(parseFloat(row.confidence || 0) * 100)}</span>
        <span>Aksiyon: {actionLabels[row.action] || row.action}</span>
        {parseFloat(row.severity) > 0 && (
          <span>Ağırlık: {parseFloat(row.severity).toFixed(1)}</span>
        )}
        {row.risk_flag === "t" && (
          <span className="text-red-500 font-medium">⚠️ Risk</span>
        )}
      </div>
    </div>
  );
}

export default function LabelCards({ data }) {
  const [tab,      setTab]      = useState("all");
  const [page,     setPage]     = useState(0);
  const [perPage,  setPerPage]  = useState(4);

  // dışarıdan filtre değişince sayfayı sıfırla
  useEffect(() => { setPage(0); }, [data]);

  const allCards       = data;
  const featuredCards  = data.filter((r) => r.should_display === "t");
  const visible        = tab === "all" ? allCards : featuredCards;

  const pageCount      = Math.ceil(visible.length / perPage);
  const currentItems   = visible.slice(page * perPage, (page + 1) * perPage);

  function handleTabChange(newTab) {
    setTab(newTab);
    setPage(0);
  }

  function handlePageChange({ selected }) {
    setPage(selected);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePerPageChange(e) {
    setPerPage(Number(e.target.value));
    setPage(0);
  }

  return (
    <div>
      {/* üst kontrol satırı */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">

        {/* sekmeler */}
        <div className="flex gap-2">
          <button
            onClick={() => handleTabChange("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              tab === "all" ? "bg-gray-800 text-white" : "bg-white border text-gray-500 hover:bg-gray-50"
            }`}
          >
            Tüm Yanıtlar ({allCards.length})
          </button>
          <button
            onClick={() => handleTabChange("featured")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              tab === "featured" ? "bg-gray-800 text-white" : "bg-white border text-gray-500 hover:bg-gray-50"
            }`}
          >
            Öne Çıkanlar ({featuredCards.length})
          </button>
        </div>

        {/* paggination */}
        <div className="flex items-center gap-3">
          <select
            value={perPage}
            onChange={handlePerPageChange}
            className="px-2 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500"
          >
            <option value={4}>4 / sayfa</option>
            <option value={8}>8 / sayfa</option>
            <option value={12}>12 / sayfa</option>
            <option value={24}>24 / sayfa</option>
          </select>

          <ReactPaginate
            pageCount={pageCount}
            forcePage={page}
            onPageChange={handlePageChange}
            previousLabel="‹"
            nextLabel="›"
            breakLabel="…"
            marginPagesDisplayed={1}
            pageRangeDisplayed={3}
            containerClassName="flex items-center -space-x-px text-sm"
            pageClassName="flex"
            pageLinkClassName="flex items-center justify-center w-8 h-8 border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 font-medium cursor-pointer"
            activeClassName="active"
            activeLinkClassName="!bg-teal-600 !text-white !border-teal-600"
            previousClassName="flex"
            previousLinkClassName="flex items-center justify-center px-2 h-8 border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 rounded-l-lg font-bold cursor-pointer"
            nextClassName="flex"
            nextLinkClassName="flex items-center justify-center px-2 h-8 border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 rounded-r-lg font-bold cursor-pointer"
            breakClassName="flex"
            breakLinkClassName="flex items-center justify-center w-8 h-8 border border-gray-200 bg-white text-gray-400 cursor-pointer"
            disabledClassName="opacity-40 cursor-not-allowed"
          />
        </div>
      </div>

      {/* kartlar */}
      {currentItems.length === 0 ? (
        <p className="text-white text-sm py-4">Bu filtre için gösterilecek kayıt yok.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentItems.map((row, i) => (
            <Card key={i} row={row} />
          ))}
        </div>
      )}
    </div>
  );
}