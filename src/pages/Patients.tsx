import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FilterBar } from "@/components/common/FilterBar";
import { StatusBadge, statusToTone } from "@/components/common/StatusBadge";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { useTable, Store } from "@/lib/store";
import { getInitials, getAvatarGradient } from "@/lib/avatar";
import { cn } from "@/lib/utils";

export default function Patients() {
  const patients = useTable("patients");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const counts = useMemo(
    () => ({
      all: patients.length,
      active: patients.filter((p) => p.status === "Actif").length,
      inactive: patients.filter((p) => p.status === "Inactif").length,
    }),
    [patients],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return patients.filter((p) => {
      if (filter === "active" && p.status !== "Actif") return false;
      if (filter === "inactive" && p.status !== "Inactif") return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q);
    });
  }, [patients, search, filter]);

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Supprimer le patient "${name}" ?`)) return;
    Store.remove("patients", id);
    toast.success("Patient supprimé");
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Patients" }]} />
      <PageHeader
        title="Patients"
        subtitle={
          <>
            Gérer vos patients · <strong className="text-primary">{patients.length} au total</strong>
          </>
        as unknown as string
        }
        actions={
          <Link
            to="/patients/new"
            className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm"
          >
            <Plus className="h-4 w-4" /> Ajouter un patient
          </Link>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        placeholder="Rechercher par nom ou email…"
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
                <th className="px-5 py-3 text-left">Patient</th>
                <th className="px-5 py-3 text-left">Contact</th>
                <th className="px-5 py-3 text-left">Statut</th>
                <th className="px-5 py-3 text-left">Notes</th>
                <th className="px-5 py-3 text-left">Dernière session</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">
                    Aucun patient trouvé.
                  </td>
                </tr>
              )}
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  className="group border-b border-border/40 transition last:border-0 hover:bg-muted/40"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold shadow-soft",
                          getAvatarGradient(p.name),
                        )}
                      >
                        {getInitials(p.name)}
                      </div>
                      <div className="min-w-0">
                        <Link to={`/patients/${p.id}`} className="block truncate font-semibold text-foreground transition hover:text-primary">
                          {p.name}
                        </Link>
                        <div className="text-xs text-muted-foreground">{p.age} ans · {p.gender === "M" ? "Homme" : "Femme"}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <div className="truncate">{p.email}</div>
                    <div className="text-xs">{p.phone}</div>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge tone={statusToTone(p.status)}>{p.status}</StatusBadge>
                  </td>
                  <td className="px-5 py-4 max-w-xs">
                    <p className="truncate text-muted-foreground">{p.condition}</p>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{p.lastSession}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1 opacity-60 transition group-hover:opacity-100">
                      <Link
                        to={`/patients/${p.id}`}
                        title="Voir"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/patients/${p.id}/edit`}
                        title="Modifier"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        title="Supprimer"
                        onClick={() => handleDelete(p.id, p.name)}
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
