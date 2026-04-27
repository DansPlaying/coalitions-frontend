import type { ReactNode } from "react";
import { Patient } from "@/lib/types";
import { formatDOB } from "@/lib/utils";
import Image from "next/image";
import {
  IconCalendar,
  IconFemale,
  IconPhone,
  IconInsurance,
} from "@/components/icons";
import InfoRow from "@/components/small/InfoRow";

interface Props {
  patient: Patient;
  action?: ReactNode;
}

export default function PatientProfile({ patient, action }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col items-center gap-4">
      {action && <div className="w-full">{action}</div>}

      <Image
        src={patient.profile_picture}
        alt={patient.name}
        width={400}
        height={400}
        unoptimized
        loading="eager"
        className="rounded-full object-cover w-36 h-36"
      />

      <h2 className="text-2xl font-extrabold text-primary text-center">
        {patient.name}
      </h2>

      <div className="w-full space-y-1">
        <InfoRow
          label="Date Of Birth"
          value={formatDOB(patient.date_of_birth)}
          icon={<IconCalendar />}
        />
        <InfoRow label="Gender" value={patient.gender} icon={<IconFemale />} />
        <InfoRow
          label="Contact Info"
          value={patient.phone_number}
          icon={<IconPhone />}
        />
        <InfoRow
          label="Emergency Contacts"
          value={patient.emergency_contact}
          icon={<IconPhone />}
        />
        <InfoRow
          label="Insurance Provider"
          value={patient.insurance_type}
          icon={<IconInsurance />}
        />
      </div>

      <button
        type="button"
        className="mt-2 bg-teal hover:bg-teal/80 text-primary font-semibold text-sm px-6 py-2 rounded-full transition-colors"
      >
        Show All Information
      </button>
    </div>
  );
}
