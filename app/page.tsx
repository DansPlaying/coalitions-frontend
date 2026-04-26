import { getJessicaTaylor, getPatients } from "@/lib/api";
import TopNav from "@/components/TopNav";
import PatientList from "@/components/PatientList";
import DiagnosisHistory from "@/components/DiagnosisHistory";
import DiagnosticList from "@/components/DiagnosticList";
import PatientProfile from "@/components/PatientProfile";
import LabResults from "@/components/LabResults";

export default async function Home() {
  const [allPatients, jessica] = await Promise.all([
    getPatients(),
    getJessicaTaylor(),
  ]);

  return (
    <div className="h-screen flex flex-col p-4 md:p-6 max-w-360 mx-auto">
      <TopNav />

      <div className="flex gap-5 flex-1 overflow-hidden">
        <PatientList patients={allPatients} selectedName="Jessica Taylor" />

        <main className="flex-1 flex flex-col gap-5 min-w-0 pb-4 overflow-hidden">
          <div className="flex-3 min-h-0 overflow-y-auto">
            <DiagnosisHistory history={jessica.diagnosis_history} />
          </div>
          <div className="flex-2 min-h-0 flex flex-col">
            <DiagnosticList items={jessica.diagnostic_list} />
          </div>
        </main>

        <aside className="w-72 shrink-0 flex flex-col gap-5 overflow-y-auto pb-4">
          <PatientProfile patient={jessica} />
          <LabResults results={jessica.lab_results} />
        </aside>
      </div>
    </div>
  );
}
