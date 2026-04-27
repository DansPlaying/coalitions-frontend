import { Patient } from "@/lib/types";
import Image from "next/image";
import { IconSearch, IconDotsMenu } from "@/components/icons";

interface Props {
  patients: Patient[];
  selectedName: string;
}

export default function PatientList({ patients, selectedName }: Props) {
  return (
    <aside className="w-75 2xl:w-91.75 shrink-0 bg-white rounded-2xl overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <h2 className="text-lg font-extrabold text-primary">Patients</h2>
        <button
          className="text-secondary hover:text-primary transition-colors"
          aria-label="Search patients"
        >
          <IconSearch />
        </button>
      </div>

      <ul className="overflow-y-auto flex-1">
        {patients.map((patient) => {
          const isSelected = patient.name === selectedName;
          return (
            <li
              key={patient.name}
              className={`flex items-center gap-3 px-5 py-3 cursor-default ${
                isSelected ? "bg-teal-light" : "hover:bg-surface"
              }`}
            >
              <Image
                src={patient.profile_picture}
                alt={patient.name}
                className="w-10 h-10 rounded-full object-cover shrink-0"
                width={40}
                height={40}
                unoptimized
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-primary truncate">
                  {patient.name}
                </p>
                <p className="text-xs text-secondary">
                  {patient.gender}, {patient.age}
                </p>
              </div>
              <button
                className="text-primary rotate-90 shrink-0"
                aria-label="More options"
              >
                <IconDotsMenu />
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
