import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { Store } from "@/lib/store";

const inputCls =
  "focus-ring h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm transition hover:border-primary/40";

export default function SessionEdit() {
  const { id } = useParams<{ id: string }>();
  const session = id ? Store.getById("sessions", id) : null;
  const navigate = useNavigate();

  const [status, setStatus] = useState<"En cours" | "Terminée" | "Annulée">(
    session?.status ?? "En cours",
  );
  const [duration, setDuration] = useState(session?.duration ?? "00:00:00");
  const [app, setApp] = useState(session?.app ?? "");
  const [exercise, setExercise] = useState(session?.exercise ?? "");
  const [device, setDevice] = useState(session?.device ?? "");
  const [notes, setNotes] = useState(session?.notes ?? "");

  if (!session) return <Navigate to="/sessions" replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    Store.update("sessions", session.id, { status, duration, app, exercise, device, notes });
    toast.success("Session mise à jour");
    navigate(`/sessions/${session.id}`);
  };

  return (
    <form onSubmit={submit}>
      <Breadcrumb
        items={[
          { label: "Pages" },
          { label: "Sessions", to: "/sessions" },
          { label: session.patientName, to: `/sessions/${session.id}` },
          { label: "Modifier" },
        ]}
      />
      <PageHeader
        title="Modifier la session"
        subtitle={`${session.patientName} · ${session.app}`}
        actions={
          <div className="flex items-center gap-2">
            <Link
              to={`/sessions/${session.id}`}
              className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" /> Annuler
            </Link>
            <button
              type="submit"
              className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm"
            >
              <Save className="h-4 w-4" /> Enregistrer
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-3xl">
        <div className="surface-card p-6 sm:p-8 animate-fade-up">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Statut">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
                className={inputCls}
              >
                <option value="En cours">En cours</option>
                <option value="Terminée">Terminée</option>
                <option value="Annulée">Annulée</option>
              </select>
            </Field>
            <Field label="Durée">
              <input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="00:00:00"
                className={inputCls}
              />
            </Field>
            <Field label="Application">
              <input value={app} onChange={(e) => setApp(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Exercice">
              <input
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="Appareil" full>
              <input value={device} onChange={(e) => setDevice(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Notes" full>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={5}
                className="focus-ring w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm transition hover:border-primary/40"
              />
            </Field>
          </div>
        </div>
      </div>

      <ChatbotFab />
    </form>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}
