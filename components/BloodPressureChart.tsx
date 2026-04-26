"use client";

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
import { DiagnosisHistoryEntry } from "@/lib/types";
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

export default function BloodPressureChart({
  history,
}: {
  history: DiagnosisHistoryEntry[];
}) {
  const last6 = [...history].slice(0, 6).reverse();

  const labels = last6.map((e) => `${e.month.slice(0, 3)}, ${e.year}`);
  const systolicData = last6.map((e) => e.blood_pressure.systolic.value);
  const diastolicData = last6.map((e) => e.blood_pressure.diastolic.value);

  const latest = history[0];

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: SYSTOLIC_COLOR,
        backgroundColor: SYSTOLIC_COLOR,
        pointBackgroundColor: SYSTOLIC_COLOR,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: DIASTOLIC_COLOR,
        backgroundColor: DIASTOLIC_COLOR,
        pointBackgroundColor: DIASTOLIC_COLOR,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: { top: 10, right: 10, bottom: 0, left: 0 },
    },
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
        ticks: {
          stepSize: 20,
          color: "#072635",
          font: { size: 11 },
        },
        grid: { color: "#E0E0E0" },
        border: { display: false },
      },
    },
  };

  return (
    <div className="bg-[#F4F0FF] rounded-2xl p-5 flex gap-6">
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex justify-between">
          <h3 className="text-base font-bold text-primary mb-4">
            Blood Pressure
          </h3>
          <div className="flex justify-end mb-4">
            <span className="flex items-center gap-1 text-sm text-secondary cursor-default">
              Last 6 months
              <IconChevronDown />
            </span>
          </div>
        </div>
        <div className="flex-1" style={{ minHeight: "220px" }}>
          <Line data={data} options={options} />
        </div>
      </div>

      <div className="w-44 shrink-0 flex flex-col">
        <div className="flex-1 flex flex-col gap-y-5">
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
    </div>
  );
}
