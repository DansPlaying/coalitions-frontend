import { getJessicaTaylor, getPatients } from "@/lib/api";
import TopNav from "@/components/TopNav";
import PatientList from "@/components/PatientList";
import PatientDrawer from "@/components/PatientDrawer";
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
    <div className="lg:h-screen flex flex-col p-3 sm:p-4 lg:p-6 max-w-360 mx-auto">
      <TopNav />

      {/*
        Mobile:  flex-col, natural page scroll
        Tablet:  flex-row — main | aside (profile+labs) side by side
        Desktop: flex-row — patient list | main | aside, h-screen internal scrolls
      */}
      <div className="flex flex-col md:flex-row gap-4 lg:gap-5 flex-1 lg:overflow-hidden pb-6 md:pb-4 lg:pb-0">

        {/* PatientList — desktop always visible, mobile/tablet via drawer */}
        <div className="hidden min-[1245px]:flex shrink-0">
          <PatientList patients={allPatients} selectedName={jessica.name} />
        </div>

        {/* Center: Diagnosis History + Diagnostic List */}
        <main className="flex-1 flex flex-col gap-4 lg:gap-5 min-w-0 lg:overflow-hidden lg:pb-4">
          <div className="lg:flex-3 lg:min-h-0 lg:overflow-y-auto">
            <DiagnosisHistory history={jessica.diagnosis_history} />
          </div>
          <div className="lg:flex-2 lg:min-h-0 lg:flex lg:flex-col">
            <DiagnosticList items={jessica.diagnostic_list} />
          </div>
        </main>

        {/*
          Right aside — profile + lab results
          Mobile:  full width, appears FIRST (order-first)
          Tablet:  w-64, appears on right (order-last)
          Desktop: w-72, appears on right
        */}
        <aside className="order-first md:order-last w-full md:w-64 lg:w-72 shrink-0 flex flex-col gap-4 lg:gap-5 lg:overflow-y-auto lg:pb-4">
          <PatientProfile
            patient={jessica}
            action={
              <PatientDrawer
                patients={allPatients}
                selectedName={jessica.name}
              />
            }
          />
          <LabResults results={jessica.lab_results} />
        </aside>

      </div>
    </div>
  );
}
