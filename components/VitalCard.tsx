import { VitalReading } from "@/lib/types";
import LevelsLabel from "@/components/LevelsLabel";

interface VitalCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  vital: VitalReading;
  bgClass: string;
}

export default function VitalCard({
  icon,
  label,
  value,
  vital,
  bgClass,
}: VitalCardProps) {
  return (
    <div className={`${bgClass} rounded-2xl p-5 flex-1 min-w-0`}>
      <div className="mb-4 w-16 h-16">{icon}</div>
      <p className="text-primary mb-1">{label}</p>
      <p className="text-3xl font-extrabold text-primary mb-5">{value}</p>
      <LevelsLabel levels={vital.levels} />
    </div>
  );
}
