import type { VitalLevel } from "./types";

export const SELECTED_PATIENT = "Jessica Taylor";

export function formatDOB(raw: string): string {
  const [month, day, year] = raw.split("/");
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function getLevelsArrow(levels: VitalLevel): "up" | "down" | null {
  if (levels === "Higher than Average") return "up";
  if (levels === "Lower than Average") return "down";
  return null;
}
