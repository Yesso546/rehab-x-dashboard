import { Link, Navigate, useParams } from "react-router-dom";
import { Mail, Phone, MapPin, Calendar, Hash, FileText, TrendingUp, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { StatusBadge, statusToTone } from "@/components/common/StatusBadge";
import { Store, useTable } from "@/lib/store";
import { getInitials, getAvatarGradient } from "@/lib/avatar";
import { cn } from "@/lib/utils";

export default function PatientDetail() {
  const { id } = useParams<{ id: string }>();
  const patient = id ? Store.getById("patients", id) : null;
  const sessions = useTable("sessions");

  if (!patient) return <Navigate to="/patients" replace />;
  const patientSessions = sessions.filter((s) => s.patientId === patient.id);

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Patients", to: "/patients" }, { label: patient.name }]} />
      <PageHeader
        title="Fiche Patient"
        subtitle={patient.condition}
        actions={
          <Link to={`/patients/${patient.id}/edit`} className="btn-gradient focus-ring inline-flex h-10 items-center rounded-xl px-4 text-sm">
            Modifier le patient
          </Link>
        }
      />

      {/* Top grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Avatar card */}
        <div className="surface-card flex flex-col items-center p-6 text-center lg:col-span-1 animate-fade-up">
          <div className="relative">
            <div className={cn("flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br text-2xl font-bold shadow-glow", getAvatarGradient(patient.name))}>
              {getInitials(patient.name)}
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <StatusBadge tone={statusToTone(patient.status)}>{patient.status}</StatusBadge>
            </div>
          </div>
          <h2 className="mt-5 text-lg font-bold text-foreground">{patient.name}</h2>
          <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {patient.age} ans</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Hash className="h-3.5 w-3.5" /> ID #{patient.id}</span>
          </div>
        </div>

        {/* Highlight metric */}
        <div className="surface-card relative overflow-hidden bg-gradient-button p-6 text-primary-foreground shadow-glow lg:col-span-1 animate-fade-up" style={{ animationDelay: "60ms" }}>
          <div aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80">Sessions totales</div>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <div className="text-4xl font-extrabold tabular-nums">{patientSessions.length || 12}</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-white/90">
                <TrendingUp className="h-3 w-3" /> +2 ce mois-ci
              </div>
            </div>
            <Calendar className="h-12 w-12 text-white/30" />
          </div>
        </div>

        <div className="surface-card p-6 lg:col-span-1 animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Dernière séance</div>
          <div className="mt-2 text-xl font-bold text-foreground">{patient.lastSession}</div>
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" /> Suivi post-opératoire standard
          </div>
        </div>

        <div className="surface-card p-6 lg:col-span-1 animate-fade-up" style={{ animationDelay: "180ms" }}>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pathologie</div>
          <div className="mt-2 text-lg font-bold leading-tight text-foreground">{patient.condition}</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">Stade II</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Chronique</span>
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="surface-card p-6 animate-fade-up">
          <div className="mb-4 border-l-4 border-primary pl-3 text-base font-bold text-foreground">Informations de contact</div>
          <ul className="space-y-4">
            <ContactItem icon={<Mail className="h-4 w-4" />} label="Email" value={patient.email} />
            <ContactItem icon={<Phone className="h-4 w-4" />} label="Téléphone" value={patient.phone} />
            <ContactItem icon={<MapPin className="h-4 w-4" />} label="Adresse" value={patient.address} />
          </ul>
        </div>

        <div className="space-y-4">
          <div className="surface-card p-6 animate-fade-up" style={{ animationDelay: "60ms" }}>
            <div className="mb-4 flex items-center justify-between">
              <div className="border-l-4 border-primary pl-3 text-base font-bold text-foreground">Documents médicaux</div>
              <button type="button" className="text-xs font-semibold text-primary transition hover:text-primary-dark">Tout voir →</button>
            </div>
            <ul className="space-y-2">
              {[
                { name: "Compte-rendu Opératoire.pdf", meta: "Ajouté le 12/10/2023 • 2.4 MB" },
                { name: "Échocardiographie_Scan.pdf", meta: "Ajouté le 05/10/2023 • 5.1 MB" },
              ].map((d) => (
                <li key={d.name} className="flex items-center gap-3 rounded-xl border border-border/60 p-3 transition hover:border-primary/40 hover:bg-primary/5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-foreground">{d.name}</div>
                    <div className="text-xs text-muted-foreground">{d.meta}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-6 animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="mb-3 border-l-4 border-primary pl-3 text-base font-bold text-foreground">Notes cliniques</div>
            <p className="relative pl-5 text-sm font-medium leading-relaxed text-foreground before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary">
              {patient.notes || "Aucune note clinique pour le moment."}
            </p>
          </div>
        </div>
      </div>

      <ChatbotFab />
    </>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 truncate text-sm font-medium text-foreground">{value || "—"}</div>
      </div>
    </li>
  );
}
