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
}

export default function PatientProfile({ patient }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col items-center gap-4">
      <Image
        src={patient.profile_picture}
        alt={patient.name}
        width={400}
        height={400}
        unoptimized
        loading="eager"
        className="rounded-full object-cover w-36 h-36"
      />
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-primary">{patient.name}</h2>
      </div>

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
