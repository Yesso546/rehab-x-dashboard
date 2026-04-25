import { Link, Navigate, useParams } from "react-router-dom";
import { Clock, BarChart3, Zap, HeartPulse, Pencil, ArrowLeft, Calendar, MapPin, Cpu } from "lucide-react";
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
  const score = 78;
  const heartRate = 82;
  const dateLabel = session.date
    ? new Date(session.date).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })
    : "—";

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Sessions", to: "/sessions" }, { label: session.patientName }]} />
      <PageHeader
        title="Session du patient"
        subtitle="Détails et métriques de la session"
        actions={
          <div className="flex items-center gap-2">
            <Link
              to="/sessions"
              className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl border border-border/60 bg-card px-3.5 text-sm font-medium text-foreground/80 transition hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" /> Retour
            </Link>
            <Link
              to={`/sessions/${session.id}/edit`}
              className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm"
            >
              <Pencil className="h-4 w-4" /> Modifier
            </Link>
          </div>
        }
      />

      <div className="mx-auto max-w-5xl">
        {/* Hero card */}
        <div className="surface-card relative overflow-hidden p-6 sm:p-8 animate-fade-up">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              {/* Avatar — badge no longer overlaps it */}
              <div
                className={cn(
                  "flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-white shadow-glow ring-2 ring-card",
                  getAvatarGradient(session.patientName),
                )}
              >
                {getInitials(session.patientName)}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-xl font-bold text-foreground sm:text-2xl">{session.patientName}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {dateLabel}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1"><Cpu className="h-3.5 w-3.5" /> {session.device}</span>
                </div>
                {/* Status moved next to identity, no overlap */}
                <div className="mt-2.5">
                  <StatusBadge tone={statusToTone(session.status)} pulse={session.status === "En cours"}>
                    {session.status}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Application</div>
              <div className="rounded-xl bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">{session.app}</div>
              <div className="text-xs text-muted-foreground">{session.exercise}</div>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Metric tone="primary" icon={<Clock className="h-5 w-5" />} label="Durée" value={session.duration} />
            <Metric tone="green"   icon={<BarChart3 className="h-5 w-5" />} label="Score" value={String(score)} suffix="/100" />
            <Metric tone="orange"  icon={<HeartPulse className="h-5 w-5" />} label="FC moyenne" value={String(heartRate)} suffix="bpm" />
            <Metric tone="purple"  icon={<Zap className="h-5 w-5" />} label="Difficulté" value="Modérée" />
          </div>

          {/* Battery */}
          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Batterie appareil</span>
              <span className="font-bold text-primary tabular-nums">{battery}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-button transition-all"
                style={{ width: `${battery}%` }}
              />
            </div>
          </div>
        </div>

        {/* Bottom grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="surface-card p-5 animate-fade-up" style={{ animationDelay: "60ms" }}>
            <div className="mb-3 border-l-4 border-primary pl-3 text-base font-bold text-foreground">Configuration</div>
            <ul className="space-y-3">
              <InfoRow label="Application" value={session.app} />
              <InfoRow label="Exercice"    value={session.exercise} />
              <InfoRow label="Appareil"    value={session.device} icon={<MapPin className="h-3.5 w-3.5" />} />
            </ul>
          </div>

          <div className="surface-card p-5 lg:col-span-2 animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="mb-3 flex items-center justify-between">
              <div className="border-l-4 border-primary pl-3 text-base font-bold text-foreground">Notes du praticien</div>
              <Link
                to={`/sessions/${session.id}/edit`}
                className="text-xs font-semibold text-primary transition hover:text-primary-dark"
              >
                Éditer →
              </Link>
            </div>
            <p className="relative pl-5 text-sm leading-relaxed text-foreground before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary">
              {session.notes || "Aucune note pour cette session."}
            </p>
          </div>
        </div>
      </div>

      <ChatbotFab />
    </>
  );
}

const toneClasses: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  green:   "bg-success-bg text-success",
  orange:  "bg-warning-bg text-warning",
  purple:  "bg-purple-500/10 text-purple-600 dark:text-purple-300",
};

function Metric({
  icon,
  label,
  value,
  suffix,
  tone = "primary",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
  tone?: keyof typeof toneClasses;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-4 transition hover:border-primary/40 hover:shadow-soft">
      <div className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl", toneClasses[tone])}>
        {icon}
      </div>
      <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-xl font-bold text-foreground tabular-nums sm:text-2xl">
        {value}
        {suffix && <small className="ml-1 text-sm font-medium text-muted-foreground">{suffix}</small>}
      </div>
    </div>
  );
}

function InfoRow({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-3 border-b border-border/40 pb-3 last:border-0 last:pb-0">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className="text-right text-sm font-semibold text-foreground">{value}</span>
    </li>
  );
}
