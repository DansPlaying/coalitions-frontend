import Image from "next/image";
import { DiagnosisHistoryEntry } from "@/lib/types";
import BloodPressureChart from "./BloodPressureChart";
import VitalCard from "./VitalCard";

export default function DiagnosisHistory({
  history,
}: {
  history: DiagnosisHistoryEntry[];
}) {
  const latest = history[0];

  return (
    <section className="bg-white rounded-2xl p-6">
      <h2 className="text-2xl font-extrabold text-primary mb-5">
        Diagnosis History
      </h2>

      <BloodPressureChart history={history} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
        <VitalCard
          label="Respiratory Rate"
          value={`${latest.respiratory_rate.value} bpm`}
          vital={latest.respiratory_rate}
          bgClass="bg-[#E0F3FA]"
          icon={
            <Image
              src="/images/respiratory_rate.png"
              alt="Respiratory Rate"
              width={64}
              height={64}
            />
          }
        />
        <VitalCard
          label="Temperature"
          value={`${latest.temperature.value}°F`}
          vital={latest.temperature}
          bgClass="bg-[#FFE6F1]"
          icon={
            <Image
              src="/images/temperature.png"
              alt="Temperature"
              width={64}
              height={64}
            />
          }
        />
        <VitalCard
          label="Heart Rate"
          value={`${latest.heart_rate.value} bpm`}
          vital={latest.heart_rate}
          bgClass="bg-[#FFE6E6]"
          icon={
            <Image
              src="/images/HeartBPM.png"
              alt="Heart Rate"
              width={64}
              height={64}
            />
          }
        />
      </div>
    </section>
  );
}
