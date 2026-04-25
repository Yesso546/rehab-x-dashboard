import { useMemo, useState } from "react";
import { Plus, Eye, Trash2, Cast, Wifi } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FilterBar } from "@/components/common/FilterBar";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { cn } from "@/lib/utils";

import mq3s from "@/assets/rehab/metaquest3s.png";
import mq3 from "@/assets/rehab/metaquest3.png";
import mq2 from "@/assets/rehab/metaquest2.png";
import mqp from "@/assets/rehab/metaquestpro.png";

type Cat = "in-session" | "available" | "offline";
type Device = {
  id: string;
  name: string;
  serial: string;
  image: string;
  battery: number;
  category: Cat;
  lastSeen: string;
  version: string;
};

const initial: Device[] = [
  { id: "1", name: "Meta Quest 3S", serial: "MQ67674841", image: mq3s, battery: 87, category: "in-session", lastSeen: "Il y a 2 min", version: "v62.0" },
  { id: "2", name: "Meta Quest 3", serial: "MQ156418648", image: mq3, battery: 50, category: "in-session", lastSeen: "Il y a 5 min", version: "v62.0" },
  { id: "3", name: "Meta Quest 3", serial: "MQ561864343", image: mq3, battery: 42, category: "available", lastSeen: "Il y a 30 min", version: "v61.0" },
  { id: "4", name: "Meta Quest 2", serial: "MQ998877665", image: mq2, battery: 95, category: "available", lastSeen: "Il y a 1 min", version: "v60.0" },
  { id: "5", name: "Meta Quest Pro", serial: "MQ112233445", image: mqp, battery: 0, category: "offline", lastSeen: "Il y a 2 jours", version: "v59.0" },
  { id: "6", name: "Meta Quest 3", serial: "MQ445566778", image: mq3, battery: 12, category: "offline", lastSeen: "Il y a 5 jours", version: "v61.0" },
];

const catTone = { "in-session": "running" as const, available: "active" as const, offline: "inactive" as const };
const catLabel = { "in-session": "En session", available: "Disponible", offline: "Hors ligne" };

export default function VrDevices() {
  const [devices, setDevices] = useState<Device[]>(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Cat>("all");

  const counts = useMemo(
    () => ({
      all: devices.length,
      "in-session": devices.filter((d) => d.category === "in-session").length,
      available: devices.filter((d) => d.category === "available").length,
      offline: devices.filter((d) => d.category === "offline").length,
    }),
    [devices],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return devices.filter((d) => {
      if (filter !== "all" && d.category !== filter) return false;
      if (!q) return true;
      return d.name.toLowerCase().includes(q) || d.serial.toLowerCase().includes(q);
    });
  }, [devices, search, filter]);

  const handleDelete = (id: string) => {
    if (!confirm("Supprimer cet appareil ?")) return;
    setDevices((arr) => arr.filter((d) => d.id !== id));
    toast.success("Appareil supprimé");
  };

  const batteryColor = (n: number) => (n >= 60 ? "bg-success" : n >= 30 ? "bg-warning" : "bg-destructive");

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Casques VR" }]} />
      <PageHeader
        title="Appareils VR"
        subtitle={<>Gérer vos casques · <strong className="text-primary">{devices.length} appareils</strong></>}
        actions={
          <button type="button" onClick={() => toast.info("Ouvrir l'ajout d'appareil")} className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Ajouter un appareil
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        placeholder="Rechercher par nom ou ID…"
        activeTab={filter}
        onTabChange={(v) => setFilter(v as typeof filter)}
        tabs={[
          { value: "all", label: "Tous", count: counts.all },
          { value: "in-session", label: "En session", count: counts["in-session"] },
          { value: "available", label: "Disponibles", count: counts.available },
          { value: "offline", label: "Hors ligne", count: counts.offline },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d, i) => (
          <div
            key={d.id}
            className="surface-card hover-lift group relative overflow-hidden p-5 animate-fade-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="mb-4 flex items-start justify-between">
              <StatusBadge tone={catTone[d.category]} pulse={d.category === "in-session"}>{catLabel[d.category]}</StatusBadge>
              <div className="flex items-center gap-1 opacity-60 transition group-hover:opacity-100">
                <button type="button" className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary" title="Voir"><Eye className="h-4 w-4" /></button>
                <button type="button" className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary" title="Caster"><Cast className="h-4 w-4" /></button>
                <button type="button" onClick={() => handleDelete(d.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive" title="Supprimer"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-2">
                <img src={d.image} alt={d.name} className="h-full w-full object-contain" loading="lazy" />
              </div>
              <div>
                <div className="font-semibold text-foreground">{d.name}</div>
                <div className="text-xs font-mono text-muted-foreground">{d.serial}</div>
              </div>
            </div>

            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">🔋 Batterie</span>
              <span className="font-semibold text-foreground tabular-nums">{d.battery}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all", batteryColor(d.battery))}
                style={{ width: `${d.battery}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Wifi className="h-3 w-3" /> {d.lastSeen}</span>
              <span className="font-mono">{d.version}</span>
            </div>
          </div>
        ))}
      </div>

      <ChatbotFab />
    </>
  );
}
