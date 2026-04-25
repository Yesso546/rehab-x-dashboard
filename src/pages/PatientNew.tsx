import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { PatientForm, emptyPatient } from "@/components/patients/PatientForm";

export default function PatientNew() {
  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Patients", to: "/patients" }, { label: "Ajouter un patient" }]} />
      <PageHeader
        title="Ajouter un patient"
        subtitle="Remplissez les informations du nouveau patient."
        actions={
          <>
            <Link to="/patients" className="focus-ring inline-flex h-10 items-center rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted">
              Annuler
            </Link>
            <button form="patient-form" type="submit" className="btn-gradient focus-ring inline-flex h-10 items-center rounded-xl px-4 text-sm">
              Ajouter
            </button>
          </>
        }
      />
      <PatientForm initial={emptyPatient} mode="new" />
      <ChatbotFab />
    </>
  );
}
