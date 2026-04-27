"use client";

import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { DiagnosisHistoryEntry } from "@/lib/types";
import { IconChevronDown } from "@/components/icons";
import BloodPressureReading from "@/components/small/BloodPressureReading";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

const SYSTOLIC_COLOR = "#E66FD2";
const DIASTOLIC_COLOR = "#8C6FE6";

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { top: 10, right: 10, bottom: 0, left: 0 } },
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index" as const, intersect: false },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: {
        color: "#072635",
        font: { size: 11 },
        autoSkip: false,
        maxRotation: 0,
      },
    },
    y: {
      min: 60,
      max: 180,
      ticks: { stepSize: 20, color: "#072635", font: { size: 11 } },
      grid: { color: "#E0E0E0" },
      border: { display: false },
    },
  },
} as const;

const POINT_STYLE = {
  pointBorderColor: "#fff",
  pointBorderWidth: 2,
  pointRadius: 6,
  pointHoverRadius: 8,
  tension: 0.4,
} as const;

interface Props {
  history: DiagnosisHistoryEntry[];
}

export default function BloodPressureChart({ history }: Props) {
  const last6 = useMemo(() => [...history].slice(0, 6).reverse(), [history]);
  const latest = history[0];

  const chartData = useMemo(
    () => ({
      labels: last6.map((e) => `${e.month.slice(0, 3)}, ${e.year}`),
      datasets: [
        {
          label: "Systolic",
          data: last6.map((e) => e.blood_pressure.systolic.value),
          borderColor: SYSTOLIC_COLOR,
          backgroundColor: SYSTOLIC_COLOR,
          pointBackgroundColor: SYSTOLIC_COLOR,
          ...POINT_STYLE,
        },
        {
          label: "Diastolic",
          data: last6.map((e) => e.blood_pressure.diastolic.value),
          borderColor: DIASTOLIC_COLOR,
          backgroundColor: DIASTOLIC_COLOR,
          pointBackgroundColor: DIASTOLIC_COLOR,
          ...POINT_STYLE,
        },
      ],
    }),
    [last6]
  );

  return (
    <div className="bg-[#F4F0FF] rounded-2xl p-5 flex flex-wrap gap-5">
      {/* Chart — grows freely but never shrinks below 260px; readings wrap below when needed */}
      <div className="flex-1 min-w-65 flex flex-col">
        <div className="flex justify-between mb-4">
          <h3 className="text-base font-bold text-primary">Blood Pressure</h3>
          <span className="flex items-center gap-1 text-sm text-secondary cursor-default">
            Last 6 months
            <IconChevronDown />
          </span>
        </div>
        <div className="flex-1 min-h-55">
          <Line data={chartData} options={CHART_OPTIONS} />
        </div>
      </div>

      {/* Readings — always stacked vertically, fixed width */}
      <div className="w-44 shrink-0 flex flex-col gap-5">
        <BloodPressureReading
          label="Systolic"
          value={latest.blood_pressure.systolic.value}
          levels={latest.blood_pressure.systolic.levels}
          color={SYSTOLIC_COLOR}
        />
        <div className="border-t border-purple-light" />
        <BloodPressureReading
          label="Diastolic"
          value={latest.blood_pressure.diastolic.value}
          levels={latest.blood_pressure.diastolic.levels}
          color={DIASTOLIC_COLOR}
        />
      </div>
    </div>
  );
}
