"use client";

import { useEffect, useState } from "react";
import PatientList from "./PatientList";
import type { Patient } from "@/lib/types";
import { IconPatients } from "./icons";

interface Props {
  patients: Patient[];
  selectedName: string;
}

export default function PatientDrawer({ patients, selectedName }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        className="min-[1245px]:hidden flex items-center gap-2 px-3 py-2 bg-white rounded-full text-sm font-semibold text-primary shadow-sm hover:bg-surface transition-colors self-start shrink-0"
        onClick={() => setOpen(true)}
        aria-label="Open patient list"
      >
        <IconPatients />
        Patients
      </button>

      <div
        className={`fixed inset-0 z-40 bg-black/50 min-[1245px]:hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 left-0 h-full w-72 z-50 min-[1245px]:hidden transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Patient list"
      >
        <div className="relative h-full">
          <button
            className="absolute top-[18px] right-3 z-10 p-1 rounded-full text-secondary hover:text-primary hover:bg-surface transition-colors"
            onClick={() => setOpen(false)}
            aria-label="Close patient list"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M12 4L4 12M4 4l8 8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <PatientList patients={patients} selectedName={selectedName} />
        </div>
      </div>
    </>
  );
}
