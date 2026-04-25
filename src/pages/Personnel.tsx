import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FilterBar } from "@/components/common/FilterBar";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { getInitials, getAvatarGradient } from "@/lib/avatar";
import { cn } from "@/lib/utils";

type Member = {
  id: string;
  name: string;
  email: string;
  role: "Administrateur" | "Kiné-Praticien" | "Technicien VR" | "Secrétariat";
  status: "Actif" | "Inactif";
  sessions: number;
};

const initial: Member[] = [
  { id: "1", name: "Dr. Thomas Miller", email: "t.miller@kineflow.com", role: "Administrateur", status: "Actif", sessions: 1284 },
  { id: "2", name: "Sarah Jenkins", email: "s.jenkins@kineflow.com", role: "Kiné-Praticien", status: "Actif", sessions: 842 },
  { id: "3", name: "Marc Dupont", email: "m.dupont@kineflow.com", role: "Technicien VR", status: "Inactif", sessions: 432 },
  { id: "4", name: "Elena Rodriguez", email: "e.rodriguez@kineflow.com", role: "Secrétariat", status: "Actif", sessions: 12 },
  { id: "5", name: "Jack Bisson", email: "j.bisson@kineflow.com", role: "Kiné-Praticien", status: "Inactif", sessions: 5 },
];

const roleColors: Record<Member["role"], string> = {
  "Administrateur": "bg-primary/10 text-primary",
  "Kiné-Praticien": "bg-sky-100 text-sky-700",
  "Technicien VR": "bg-warning/15 text-warning",
  "Secrétariat": "bg-pink-100 text-pink-700",
};

export default function Personnel() {
  const [members, setMembers] = useState<Member[]>(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const counts = useMemo(
    () => ({ all: members.length, active: members.filter((m) => m.status === "Actif").length, inactive: members.filter((m) => m.status === "Inactif").length }),
    [members],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return members.filter((m) => {
      if (filter === "active" && m.status !== "Actif") return false;
      if (filter === "inactive" && m.status !== "Inactif") return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
    });
  }, [members, search, filter]);

  const max = Math.max(1, ...members.map((m) => m.sessions));

  const handleDelete = (id: string) => {
    if (!confirm("Supprimer ce profil ?")) return;
    setMembers((arr) => arr.filter((m) => m.id !== id));
    toast.success("Profil supprimé");
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Personnel" }]} />
      <PageHeader
        title="Gestion du personnel"
        subtitle="Gérez les membres de votre clinique et leurs permissions d'accès."
        actions={
          <button type="button" onClick={() => toast.info("Ouvrir l'ajout de membre")} className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Ajouter un membre
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        placeholder="Rechercher par nom ou rôle…"
        activeTab={filter}
        onTabChange={(v) => setFilter(v as typeof filter)}
        tabs={[
          { value: "all", label: "Tous", count: counts.all },
          { value: "active", label: "Actifs", count: counts.active },
          { value: "inactive", label: "Inactifs", count: counts.inactive },
        ]}
      />

      <div className="surface-card overflow-hidden animate-fade-up">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 text-left">Membre</th>
                <th className="px-5 py-3 text-left">Rôle</th>
                <th className="px-5 py-3 text-left">Statut</th>
                <th className="px-5 py-3 text-left">Sessions</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="group border-b border-border/40 transition last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold", getAvatarGradient(m.name))}>
                        {getInitials(m.name)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{m.name}</div>
                        <div className="text-xs text-muted-foreground">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider", roleColors[m.role])}>{m.role}</span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge tone={m.status === "Actif" ? "active" : "inactive"}>{m.status}</StatusBadge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-sm font-semibold tabular-nums text-foreground">{m.sessions.toLocaleString("fr-FR")}</span>
                      <div className="h-1.5 flex-1 max-w-[140px] overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-gradient-button transition-all" style={{ width: `${(m.sessions / max) * 100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1 opacity-60 transition group-hover:opacity-100">
                      <button type="button" onClick={() => toast.info("Modifier le membre")} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"><Pencil className="h-4 w-4" /></button>
                      <button type="button" onClick={() => handleDelete(m.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          <span>Affichage de <strong className="text-foreground">1 à {filtered.length}</strong> sur <strong className="text-foreground">{members.length}</strong> membres</span>
          <div className="flex items-center gap-1">
            <button type="button" className="rounded-lg border border-border bg-card px-3 py-1.5 font-medium transition hover:bg-muted">Précédent</button>
            <button type="button" className="rounded-lg bg-gradient-button px-3 py-1.5 font-semibold text-primary-foreground">1</button>
            <button type="button" className="rounded-lg border border-border bg-card px-3 py-1.5 font-medium transition hover:bg-muted">2</button>
            <button type="button" className="rounded-lg border border-border bg-card px-3 py-1.5 font-medium transition hover:bg-muted">Suivant</button>
          </div>
        </div>
      </div>

      <ChatbotFab />
    </>
  );
}
