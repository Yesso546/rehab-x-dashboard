import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Eye, Pencil, Trash2, Clock, CheckCircle2, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FilterBar } from "@/components/common/FilterBar";
import { StatusBadge, statusToTone } from "@/components/common/StatusBadge";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { StatCard } from "@/components/dashboard/StatCard";
import { useTable, Store } from "@/lib/store";
import { getInitials, getAvatarGradient } from "@/lib/avatar";
import { cn } from "@/lib/utils";

export default function Sessions() {
  const sessions = useTable("sessions");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed" | "cancelled">("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sessions.filter((s) => {
      if (filter === "active" && s.status !== "En cours") return false;
      if (filter === "completed" && s.status !== "Terminée") return false;
      if (filter === "cancelled" && s.status !== "Annulée") return false;
      if (!q) return true;
      return s.patientName.toLowerCase().includes(q) || s.app.toLowerCase().includes(q);
    });
  }, [sessions, search, filter]);

  const handleDelete = (id: string) => {
    if (!confirm("Supprimer cette session ?")) return;
    Store.remove("sessions", id);
    toast.success("Session supprimée");
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Sessions" }]} />
      <PageHeader
        title="Sessions"
        subtitle={
          <>
            Historique et gestion de vos sessions VR · <strong className="text-primary">{sessions.length} session{sessions.length > 1 ? "s" : ""}</strong>
          </>
        }
        actions={
          <Link to="/sessions/new" className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Nouvelle session
          </Link>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Aujourd'hui" value={18} icon={<Clock className="h-4.5 w-4.5" />} tone="purple" change="+8 vs hier" changeKind="positive" delay={0} />
        <StatCard label="Cette semaine" value={87} icon={<TrendingUp className="h-4.5 w-4.5" />} tone="green" change="+12%" changeKind="positive" delay={60} />
        <StatCard label="Durée moyenne" value="22 min" icon={<Clock className="h-4.5 w-4.5" />} tone="orange" change="-2 min" changeKind="negative" delay={120} />
        <StatCard label="Taux de réussite" value="87%" icon={<CheckCircle2 className="h-4.5 w-4.5" />} tone="green" change="+5%" changeKind="positive" delay={180} />
      </div>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        placeholder="Rechercher par patient…"
        activeTab={filter}
        onTabChange={(v) => setFilter(v as typeof filter)}
        tabs={[
          { value: "all", label: "Toutes" },
          { value: "active", label: "Actives" },
          { value: "completed", label: "Terminées" },
          { value: "cancelled", label: "Annulées" },
        ]}
      />

      <div className="surface-card overflow-hidden animate-fade-up">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 text-left">Patient</th>
                <th className="px-5 py-3 text-left">Appareil</th>
                <th className="px-5 py-3 text-left">Statut</th>
                <th className="px-5 py-3 text-left">Application</th>
                <th className="px-5 py-3 text-left">Durée</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">Aucune session.</td></tr>
              )}
              {filtered.map((s) => (
                <tr key={s.id} className="group border-b border-border/40 transition last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold", getAvatarGradient(s.patientName))}>
                        {getInitials(s.patientName)}
                      </div>
                      <Link to={`/sessions/${s.id}`} className="font-semibold text-foreground transition hover:text-primary">{s.patientName}</Link>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{s.device}</td>
                  <td className="px-5 py-4">
                    <StatusBadge tone={statusToTone(s.status)} pulse={s.status === "En cours"}>{s.status}</StatusBadge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-foreground">{s.app}</div>
                    <div className="text-xs text-muted-foreground">{s.exercise}</div>
                  </td>
                  <td className="px-5 py-4 font-mono text-foreground tabular-nums">{s.duration}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1 opacity-70 transition group-hover:opacity-100">
                      <Link
                        to={`/sessions/${s.id}`}
                        title="Voir le détail"
                        aria-label="Voir le détail"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/sessions/${s.id}/edit`}
                        title="Modifier"
                        aria-label="Modifier"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.id)}
                        title="Supprimer"
                        aria-label="Supprimer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ChatbotFab />
    </>
  );
}
