import { useState, useEffect } from "react";
import Papa from "papaparse";

export function useCsvData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse("/data.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setData(results.data);
        setLoading(false);
      },
      error: () => {
        console.error("CSV okunamadı");
        setLoading(false);
      },
    });
  }, []);

  return { data, loading };
}