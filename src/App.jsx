import React, { useState, useMemo, useEffect } from "react";
import { useCsvData } from "./hooks/useCsvData";
import SurveyFilter from "./components/SurveyFilter";
import StatsCards from "./components/StatsCards";
import SentimentChart from "./components/SentimentChart";
import LabelCards from "./components/LabelCards";

export default function App() {
  const { data, loading } = useCsvData();
  const [selectedSurvey, setSelectedSurvey] = useState("all");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // benzersiz survey id'leri
  const surveys = useMemo(() => {
    return [...new Set(data.map((r) => r.survey_id))];
  }, [data]);

  // seçili ankete göre filtrele
  const surveyData = useMemo(() => {
    if (selectedSurvey === "all") return data;
    return data.filter((r) => r.survey_id === selectedSurvey);
  }, [data, selectedSurvey]);

  // seçili duygu/risk kutusuna göre filtreleme
  const filteredData = useMemo(() => {
    if (selectedFilter === "all")      return surveyData;
    if (selectedFilter === "risk")     return surveyData.filter((r) => r.risk_flag === "t");
    if (selectedFilter === "unknown")  return surveyData.filter((r) => !r.sentiment?.trim());
    return surveyData.filter((r) => r.sentiment === selectedFilter);
  }, [surveyData, selectedFilter]);

  function handleFilterClick(key) {
    setSelectedFilter((prev) => (prev === key ? "all" : key));
  }

  function handleReset() {
    setSelectedSurvey("all");
    setSelectedFilter("all");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(160deg, #0d9488 0%, #0f766e 50%, #115e59 100%)" }}>
        <p className="text-white text-sm">Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{
      backgroundImage: "url('/background.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
    }}>

      {/* navbar */}
      <div
        className="sticky top-0 z-50 overflow-hidden transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "white" : "rgba(0,0,0,0.15)",
          boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.08)" : "none",
        }}
      >
        {!scrolled && (
          <>
            <div className="absolute rounded-full pointer-events-none" style={{
              background: "radial-gradient(circle, rgba(0,212,170,0.6) 0%, transparent 70%)",
              filter: "blur(2px)", width: "400px", height: "400px",
              top: "-150px", left: "-80px",
            }} />
            <div className="absolute rounded-full pointer-events-none" style={{
              background: "radial-gradient(circle, rgba(0,212,170,0.4) 0%, transparent 70%)",
              filter: "blur(2px)", width: "300px", height: "300px",
              top: "-100px", right: "100px",
            }} />
          </>
        )}

        <div className="relative max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-1 h-12 rounded-full transition-colors duration-300 ${scrolled ? "bg-teal-500" : "bg-white opacity-60"}`} />
            <h1
              onClick={handleReset}
              className={`text-2xl font-bold transition-colors duration-300 cursor-pointer ${scrolled ? "text-teal-600" : "text-white"}`}
            >
              Ne Dendy?
            </h1>
          </div>
          <SurveyFilter
            surveys={surveys}
            selected={selectedSurvey}
            onChange={(v) => { setSelectedSurvey(v); setSelectedFilter("all"); }}
            scrolled={scrolled}
          />
        </div>
      </div>

      {/* içerik */}
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <StatsCards
          data={surveyData}
          selectedFilter={selectedFilter}
          onFilterClick={handleFilterClick}
        />
        <SentimentChart data={surveyData} />
        <LabelCards data={filteredData} />
      </div>

    </div>
  );
}