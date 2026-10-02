"use client";

import { useState } from "react";
import { InterpolationMethod } from "@/lib/types";
import { interpolateAt as evaluateMethod } from "@/lib/interpolation";

interface RateQueryProps {
  method: InterpolationMethod;
  xData: number[];
  yData: number[];
  smoothingFactor?: number;
  /** Curve reference date (YYYY-MM-DD); business days are counted from it. */
  referenceDate: string;
}

export default function RateQuery({
  method,
  xData,
  yData,
  smoothingFactor,
  referenceDate,
}: RateQueryProps) {
  const [queryDate, setQueryDate] = useState("");
  const [queryBdays, setQueryBdays] = useState<number | "">("");
  const [resultDateRate, setResultDateRate] = useState<number | null>(null);
  const [resultBdaysRate, setResultBdaysRate] = useState<number | null>(null);

  const interpolateAt = (bdays: number): number | null => {
    if (xData.length < 2 || bdays <= 0) return null;
    try {
      // No extrapolation: clamp to the observed vertex range
      const x = Math.min(Math.max(bdays, Math.min(...xData)), Math.max(...xData));
      const [rate] = evaluateMethod(method, xData, yData, [x], smoothingFactor);
      return Number.isFinite(rate) ? rate : null;
    } catch {
      return null;
    }
  };

  const handleDateQuery = async () => {
    if (!queryDate) return;
    try {
      const res = await fetch(
        `/api/bdays?start=${referenceDate}&end=${queryDate}`
      );
      if (!res.ok) {
        setResultDateRate(null);
        return;
      }
      const data = await res.json();
      const bdays = data.bdays as number;
      const rate = interpolateAt(bdays);
      setResultDateRate(rate);
    } catch {
      setResultDateRate(null);
    }
  };

  const handleBdaysQuery = () => {
    if (queryBdays === "" || queryBdays <= 0) return;
    const rate = interpolateAt(queryBdays);
    setResultBdaysRate(rate);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Query by date */}
      <div className="glass-panel p-4 rounded-lg">
        <h3 className="text-sm text-outline uppercase mb-3">
          Consultar por Data
        </h3>
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <label className="text-xs text-outline block mb-1">
              Data de Vencimento
            </label>
            <input
              type="date"
              value={queryDate}
              onChange={(e) => setQueryDate(e.target.value)}
              className="w-full bg-surface-container-high border border-outline-variant rounded-md px-3 py-1.5 text-sm text-on-surface"
            />
          </div>
          <button
            type="button"
            onClick={handleDateQuery}
            className="bg-primary-container text-on-primary font-semibold px-3 py-1.5 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Consultar
          </button>
        </div>
        {resultDateRate !== null && (
          <div className="mt-3 text-center">
            <div className="text-3xl font-bold text-primary-container">
              {(resultDateRate * 100).toFixed(4)}%
            </div>
            <div className="text-xs text-outline mt-1">Taxa interpolada</div>
          </div>
        )}
      </div>

      {/* Query by business days */}
      <div className="glass-panel p-4 rounded-lg">
        <h3 className="text-sm text-outline uppercase mb-3">
          Consultar por Dias Úteis
        </h3>
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <label className="text-xs text-outline block mb-1">
              Dias Úteis
            </label>
            <input
              type="number"
              min={1}
              value={queryBdays}
              onChange={(e) =>
                setQueryBdays(e.target.value === "" ? "" : Number(e.target.value))
              }
              className="w-full bg-surface-container-high border border-outline-variant rounded-md px-3 py-1.5 text-sm text-on-surface"
              placeholder="Ex: 252"
            />
          </div>
          <button
            type="button"
            onClick={handleBdaysQuery}
            className="bg-primary-container text-on-primary font-semibold px-3 py-1.5 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Consultar
          </button>
        </div>
        {resultBdaysRate !== null && (
          <div className="mt-3 text-center">
            <div className="text-3xl font-bold text-primary-container">
              {(resultBdaysRate * 100).toFixed(4)}%
            </div>
            <div className="text-xs text-outline mt-1">Taxa interpolada</div>
          </div>
        )}
      </div>
    </div>
  );
}
