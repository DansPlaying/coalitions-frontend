import type { VitalLevel } from "@/lib/types";
import { getLevelsArrow } from "@/lib/utils";
import { IconArrowUp } from "@/components/icons";

export default function LevelsLabel({ levels }: { levels: VitalLevel }) {
  const arrow = getLevelsArrow(levels);
  return (
    <span className="flex items-center gap-1 text-sm text-primary mt-1">
      {arrow && (
        <IconArrowUp className={arrow === "down" ? "rotate-180" : ""} />
      )}
      {levels}
    </span>
  );
}
