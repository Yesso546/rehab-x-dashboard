import { Link, useParams, Navigate } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { PatientForm } from "@/components/patients/PatientForm";
import { Store } from "@/lib/store";

export default function PatientEdit() {
  const { id } = useParams<{ id: string }>();
  const patient = id ? Store.getById("patients", id) : null;
  if (!patient) return <Navigate to="/patients" replace />;

  const initial = {
    name: patient.name, age: patient.age, gender: patient.gender, email: patient.email,
    condition: patient.condition, status: patient.status, phone: patient.phone,
    address: patient.address, notes: patient.notes,
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Patients", to: "/patients" }, { label: "Modifier" }]} />
      <PageHeader
        title="Modifier un patient"
        subtitle="Mettre à jour les informations du patient."
        actions={
          <>
            <Link to="/patients" className="focus-ring inline-flex h-10 items-center rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted">
              Annuler
            </Link>
            <button form="patient-form" type="submit" className="btn-gradient focus-ring inline-flex h-10 items-center rounded-xl px-4 text-sm">
              Enregistrer
            </button>
          </>
        }
      />
      <PatientForm initial={initial} mode="edit" id={id} />
      <ChatbotFab />
    </>
  );
}
