import type { VitalLevel } from "@/lib/types";
import LevelsLabel from "@/components/LevelsLabel";

interface Props {
  label: string;
  value: number;
  levels: VitalLevel;
  color: string;
}

export default function BloodPressureReading({
  label,
  value,
  levels,
  color,
}: Props) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span
          className="w-3 h-3 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm font-semibold text-primary">{label}</span>
      </div>
      <p className="text-2xl py-2 font-bold text-primary leading-none">
        {value}
      </p>
      <LevelsLabel levels={levels} />
    </div>
  );
}
