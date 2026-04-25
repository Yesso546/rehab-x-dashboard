import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FilterBar } from "@/components/common/FilterBar";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { getInitials } from "@/lib/avatar";
import { cn } from "@/lib/utils";

type Org = { id: string; name: string; type: string; flag: string; country: string; status: "Actif" | "Inactif"; phone: string; expire: string; color: string };

const initial: Org[] = [
  { id: "1", name: "Tunis Med Center", type: "Public Health Branch", flag: "🇹🇳", country: "Tunisia", status: "Actif", phone: "+216 xx xxx xxx", expire: "11 Avril 2028", color: "bg-primary/10 text-primary" },
  { id: "2", name: "Lyon Care Hub", type: "Private Clinic Group", flag: "🇫🇷", country: "France", status: "Actif", phone: "+33 x xx xx xx xx", expire: "12 May 2029", color: "bg-indigo-100 text-indigo-700" },
  { id: "3", name: "Sousse Rehab", type: "Specialist Center", flag: "🇹🇳", country: "Tunisia", status: "Actif", phone: "+216 xx xxx xxx", expire: "3 June 2031", color: "bg-pink-100 text-pink-700" },
  { id: "4", name: "Berlin Research", type: "University Hospital", flag: "🇩🇪", country: "Germany", status: "Actif", phone: "+49 xx xxxxxx", expire: "18 August 2027", color: "bg-warning/15 text-warning" },
];

export default function Organisations() {
  const [orgs, setOrgs] = useState<Org[]>(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orgs.filter((o) => {
      if (filter === "active" && o.status !== "Actif") return false;
      if (filter === "inactive" && o.status !== "Inactif") return false;
      if (!q) return true;
      return o.name.toLowerCase().includes(q) || o.country.toLowerCase().includes(q);
    });
  }, [orgs, search, filter]);

  const handleDelete = (id: string) => {
    if (!confirm("Supprimer cette organisation ?")) return;
    setOrgs((arr) => arr.filter((o) => o.id !== id));
    toast.success("Organisation supprimée");
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Organisations" }]} />
      <PageHeader
        title="Gestion des organisations"
        subtitle="Gérez les centres de réhabilitation dans Rehab X"
        actions={
          <button type="button" onClick={() => toast.info("Ouvrir l'ajout d'organisation")} className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Ajouter une organisation
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        placeholder="Rechercher par emplacement ou nom…"
        activeTab={filter}
        onTabChange={(v) => setFilter(v as typeof filter)}
        tabs={[
          { value: "all", label: "Toutes" },
          { value: "active", label: "Actives" },
          { value: "inactive", label: "Inactives" },
        ]}
      />

      <div className="surface-card overflow-hidden animate-fade-up">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 text-left">Organisation</th>
                <th className="px-5 py-3 text-left">Location</th>
                <th className="px-5 py-3 text-left">Statut</th>
                <th className="px-5 py-3 text-left">Téléphone</th>
                <th className="px-5 py-3 text-left">Expiration contrat</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="group border-b border-border/40 transition last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold", o.color)}>
                        {getInitials(o.name)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{o.name}</div>
                        <div className="text-xs text-muted-foreground">{o.type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <span className="mr-2 text-base">{o.flag}</span>{o.country}
                  </td>
                  <td className="px-5 py-4"><StatusBadge tone="active">{o.status}</StatusBadge></td>
                  <td className="px-5 py-4 font-mono text-muted-foreground">{o.phone}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.expire}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1 opacity-60 transition group-hover:opacity-100">
                      <button type="button" onClick={() => toast.info("Modifier")} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"><Pencil className="h-4 w-4" /></button>
                      <button type="button" onClick={() => handleDelete(o.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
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
