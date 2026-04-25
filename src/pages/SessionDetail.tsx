import { Navigate, useParams } from "react-router-dom";
import { Clock, BarChart3, Zap, HeartPulse } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { StatusBadge, statusToTone } from "@/components/common/StatusBadge";
import { Store } from "@/lib/store";
import { getInitials, getAvatarGradient } from "@/lib/avatar";
import { cn } from "@/lib/utils";

export default function SessionDetail() {
  const { id } = useParams<{ id: string }>();
  const session = id ? Store.getById("sessions", id) : null;
  if (!session) return <Navigate to="/sessions" replace />;

  const battery = 50;

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Sessions", to: "/sessions" }, { label: "Patient Session" }]} />
      <PageHeader title="Session du patient" subtitle="Détails et métriques de la session en cours" />

      <div className="mx-auto max-w-4xl">
        <div className="surface-card p-6 sm:p-8 animate-fade-up">
          {/* Header */}
          <div className="mb-8 flex items-center gap-4">
            <div className="relative">
              <div className={cn("flex h-18 w-18 h-[72px] w-[72px] items-center justify-center rounded-2xl border-2 border-primary/40 bg-gradient-to-br text-2xl font-bold", getAvatarGradient(session.patientName))}>
                {getInitials(session.patientName)}
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                <StatusBadge tone={statusToTone(session.status)} pulse={session.status === "En cours"}>{session.status}</StatusBadge>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{session.patientName}</h2>
              <div className="mt-1 text-sm text-muted-foreground">{session.app} · {session.exercise}</div>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
            <Metric icon={<Clock className="h-5 w-5" />} label="Durée" value={session.duration} />
            <Metric icon={<Zap className="h-5 w-5" />} label="Difficulté" value={session.exercise} />
            <Metric icon={<BarChart3 className="h-5 w-5" />} label="Score" value="78" suffix="/100" />
            <Metric icon={<HeartPulse className="h-5 w-5" />} label="FC moyenne" value="82" suffix="bpm" />
          </div>

          <div className="my-8 h-px bg-border" />

          {/* Info row */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <InfoItem label="Application" value={session.app} />
            <InfoItem label="Exercice" value={session.exercise} />
            <InfoItem label="Appareil" value={session.device} />
          </div>

          {/* Battery */}
          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Batterie appareil</span>
              <span className="font-bold text-primary tabular-nums">{battery}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-button transition-all" style={{ width: `${battery}%` }} />
            </div>
          </div>

          {/* Notes */}
          <div className="mt-8">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Notes</div>
            <div className="rounded-xl border border-border/60 bg-muted/30 p-4 text-sm leading-relaxed text-foreground">
              {session.notes || "Aucune note pour cette session."}
            </div>
          </div>
        </div>
      </div>

      <ChatbotFab />
    </>
  );
}

function Metric({ icon, label, value, suffix }: { icon: React.ReactNode; label: string; value: string; suffix?: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</div>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 text-2xl font-bold text-foreground tabular-nums">
          {value}
          {suffix && <small className="ml-1 text-sm font-medium text-muted-foreground">{suffix}</small>}
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-base font-bold text-primary">{value}</div>
    </div>
  );
}
