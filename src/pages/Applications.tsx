import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { Search } from "lucide-react";

import waterFlow from "@/assets/rehab/app_water_flow.png";
import inkBrush from "@/assets/rehab/app_ink_brush.png";
import fireControl from "@/assets/rehab/app_fire_control.png";
import paperPlane from "@/assets/rehab/app_paper_plane.png";

type App = { id: string; project: string; title: string; desc: string; image: string; uploaded: string };

const initial: App[] = [
  { id: "1", project: "PROJECT #1", title: "Water Flow", desc: "Music is something that every person has his or her own specific opinion about.", image: waterFlow, uploaded: "01/04/2025" },
  { id: "2", project: "PROJECT #2", title: "Ink Brush", desc: "Different people have different taste, and various types of music.", image: inkBrush, uploaded: "21/04/2025" },
  { id: "3", project: "PROJECT #3", title: "Fire Control", desc: "Why would anyone pick blue over pink. Pink is obviously a better color.", image: fireControl, uploaded: "15/04/2025" },
  { id: "4", project: "PROJECT #4", title: "PaperPlane", desc: "Why would anyone pick blue over pink. Pink is obviously a better color.", image: paperPlane, uploaded: "11/04/2025" },
];

export default function Applications() {
  const [apps, setApps] = useState<App[]>(initial);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((a) => a.title.toLowerCase().includes(q));
  }, [apps, search]);

  const handleDelete = (id: string, title: string) => {
    if (!confirm(`Supprimer "${title}" ?`)) return;
    setApps((arr) => arr.filter((a) => a.id !== id));
    toast.success("Application supprimée");
  };

  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Applications" }]} />
      <PageHeader
        title="Search Application"
        subtitle="Manage your VR rehabilitation library."
        actions={
          <button type="button" onClick={() => toast.info("Ouvrir l'ajout d'application")} className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Add New Application
          </button>
        }
      />

      <div className="surface-card mb-6 animate-fade-up p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Application…"
            className="focus-ring h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((a, i) => (
          <div
            key={a.id}
            className="surface-card hover-lift group relative overflow-hidden p-0 animate-fade-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="absolute right-3 top-3 z-10 flex gap-1 opacity-0 transition group-hover:opacity-100">
              <button type="button" onClick={() => toast.info("Modifier l'application")} className="flex h-8 w-8 items-center justify-center rounded-lg bg-card/90 text-muted-foreground shadow-soft backdrop-blur transition hover:text-primary"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => handleDelete(a.id, a.title)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-card/90 text-muted-foreground shadow-soft backdrop-blur transition hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
              <img src={a.image} alt={a.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="p-4">
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-primary">{a.project}</div>
              <h3 className="text-base font-bold text-foreground">{a.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{a.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <button type="button" className="text-xs font-semibold uppercase tracking-wider text-primary transition hover:text-primary-dark">View Project →</button>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Uploaded {a.uploaded}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ChatbotFab />
    </>
  );
}
