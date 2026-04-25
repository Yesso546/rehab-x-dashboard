import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { Store, useTable } from "@/lib/store";
import { cn } from "@/lib/utils";

const inputCls = "focus-ring h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm transition hover:border-primary/40";

const sliders = [
  { key: "speed", label: "Vitesse", value: "1.2x", initial: 30 },
  { key: "period", label: "Période", value: "1h", initial: 40 },
  { key: "amplitude", label: "Amplitude", value: "80%", initial: 80 },
  { key: "score", label: "Target Score", value: "200 P", initial: 65 },
  { key: "duration", label: "Temps de session", value: "15 min", initial: 20 },
  { key: "force", label: "Force", value: "1", initial: 10 },
  { key: "rest", label: "Intervalles de repos", value: "30 sec", initial: 30 },
  { key: "reps", label: "Chance de répétition", value: "2 fois", initial: 15 },
];

export default function SessionNew() {
  const patients = useTable("patients");
  const navigate = useNavigate();
  const [patientId, setPatientId] = useState("");
  const [device, setDevice] = useState("Meta Quest 3");
  const [app, setApp] = useState("Zen Garden");
  const [difficulty, setDifficulty] = useState("Modéré");
  const [hand, setHand] = useState<Set<string>>(new Set(["Droit"]));
  const [fingers, setFingers] = useState<Set<number>>(new Set([0, 2]));

  const toggleHand = (h: string) => setHand((s) => { const n = new Set(s); n.has(h) ? n.delete(h) : n.add(h); return n; });
  const toggleFinger = (i: number) => setFingers((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });

  const launch = (e: FormEvent) => {
    e.preventDefault();
    if (!patientId) { toast.error("Veuillez sélectionner un patient !"); return; }
    const p = patients.find((x) => x.id === patientId);
    if (!p) return;
    Store.add("sessions", {
      patientId, patientName: p.name,
      duration: "00:00:00", app, exercise: difficulty, device,
      status: "En cours", notes: `Session ${app} (${difficulty})`,
    });
    toast.success("Session lancée !");
    navigate("/sessions");
  };

  return (
    <form onSubmit={launch}>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Sessions", to: "/sessions" }, { label: "Nouvelle session" }]} />
      <PageHeader
        title="Nouvelle session VR"
        subtitle="Configurez et lancez une nouvelle session."
        actions={
          <>
            <Link to="/sessions" className="focus-ring inline-flex h-10 items-center rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted">Annuler</Link>
            <button type="submit" className="btn-gradient focus-ring inline-flex h-10 items-center rounded-xl px-4 text-sm">Lancer la session</button>
          </>
        }
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <div className="surface-card space-y-5 p-6 animate-fade-up">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Patient</label>
            <select required value={patientId} onChange={(e) => setPatientId(e.target.value)} className={inputCls}>
              <option value="">Sélectionner un patient…</option>
              {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Appareil</label>
              <select value={device} onChange={(e) => setDevice(e.target.value)} className={inputCls}>
                <option>Meta Quest 3</option><option>Meta Quest 3S</option><option>Meta Quest Pro</option><option>Meta Quest 2</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Exercice</label>
              <select value={app} onChange={(e) => setApp(e.target.value)} className={inputCls}>
                <option>Zen Garden</option><option>Fire Control</option><option>Ink Brush</option>
                <option>Motion Tracker</option><option>Balance Guard</option><option>Spine Align</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Difficulté</label>
            <div className="flex gap-2">
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={cn(inputCls, "flex-1")}>
                <option>Facile</option><option>Modéré</option><option>Difficile</option>
              </select>
              <button type="button" title="Personnaliser" className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-primary">
                <SlidersHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="surface-card p-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
          <h3 className="mb-4 text-base font-bold text-foreground">Configuration prédéfinie</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {sliders.map((s) => (
              <SliderField key={s.key} label={s.label} value={s.value} initial={s.initial} />
            ))}
          </div>
        </div>

        <div className="surface-card p-6 animate-fade-up" style={{ animationDelay: "200ms" }}>
          <h3 className="mb-3 text-base font-bold text-foreground">Main</h3>
          <div className="flex flex-wrap gap-2">
            {["Gauche", "Droit", "Les deux"].map((h) => (
              <button key={h} type="button" onClick={() => toggleHand(h)} className={cn("rounded-xl border px-4 py-2 text-sm font-semibold transition", hand.has(h) ? "border-primary bg-gradient-button text-primary-foreground shadow-soft" : "border-border bg-card text-foreground hover:border-primary/40")}>
                {h}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card p-6 animate-fade-up" style={{ animationDelay: "300ms" }}>
          <h3 className="mb-3 text-base font-bold text-foreground">Doigts</h3>
          <div className="flex flex-wrap gap-2">
            {["Pouce", "Index", "Majeur", "Annulaire", "Auriculaire"].map((f, i) => (
              <button key={f} type="button" onClick={() => toggleFinger(i)} className={cn("rounded-xl border px-4 py-2 text-sm font-semibold transition", fingers.has(i) ? "border-primary bg-gradient-button text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40")}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ChatbotFab />
    </form>
  );
}

function SliderField({ label, value, initial }: { label: string; value: string; initial: number }) {
  const [v, setV] = useState(initial);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="font-mono font-bold text-primary tabular-nums">{value}</span>
      </div>
      <input
        type="range" min={0} max={100} value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-glow [&::-webkit-slider-thumb]:transition hover:[&::-webkit-slider-thumb]:scale-110"
      />
    </div>
  );
}
