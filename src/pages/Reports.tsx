import { Plus, FileText, Eye, Download, Calendar, Users, Clock, Star, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ChatbotFab } from "@/components/common/ChatbotFab";
import { StatCard } from "@/components/dashboard/StatCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { cn } from "@/lib/utils";

const weeklyData = Array.from({ length: 12 }, (_, i) => ({ s: `S${i + 1}`, v: 20 + Math.round(Math.random() * 40) }));
const pathologyData = [
  { name: "LCA / Genou", v: 32, color: "hsl(var(--primary))" },
  { name: "Lombaire", v: 24, color: "hsl(var(--primary-light))" },
  { name: "Épaule", v: 18, color: "hsl(var(--success))" },
  { name: "Poignet", v: 15, color: "hsl(var(--warning))" },
  { name: "Autre", v: 11, color: "hsl(var(--muted-foreground))" },
];

const reports = [
  { title: "Rapport mensuel – Février 2026", date: "23/02/2026", tag: "Mensuel", tagClass: "bg-primary/10 text-primary" },
  { title: "Bilan patient – Marie Dupont", date: "20/02/2026", tag: "Patient", tagClass: "bg-success-bg text-success" },
  { title: "Rapport hebdomadaire S08", date: "17/02/2026", tag: "Hebdo", tagClass: "bg-sky-100 text-sky-600" },
  { title: "Statistiques appareils VR", date: "15/02/2026", tag: "Technique", tagClass: "bg-warning/15 text-warning" },
  { title: "Bilan trimestriel Q4 2025", date: "10/01/2026", tag: "Trimestriel", tagClass: "bg-pink-100 text-pink-600" },
];

const tooltipStyle = {
  background: "hsl(var(--popover))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 12,
  boxShadow: "var(--shadow-md)",
  fontSize: 12,
};

export default function Reports() {
  return (
    <>
      <Breadcrumb items={[{ label: "Pages" }, { label: "Rapports" }]} />
      <PageHeader
        title="Rapports"
        subtitle="Analyses et export de données"
        actions={
          <button type="button" onClick={() => toast.success("Génération du rapport en cours…")} className="btn-gradient focus-ring inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm">
            <Plus className="h-4 w-4" /> Générer un rapport
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Sessions ce mois" value={342} icon={<Clock className="h-4.5 w-4.5" />} tone="purple" change="+18%" changeLabel="vs mois dernier" changeKind="positive" delay={0} />
        <StatCard label="Patients traités" value={89} icon={<Users className="h-4.5 w-4.5" />} tone="green" change="+7" changeLabel="nouveaux" changeKind="positive" delay={60} />
        <StatCard label="Heures totales" value="125h" icon={<TrendingUp className="h-4.5 w-4.5" />} tone="orange" change="+22h" changeKind="positive" delay={120} />
        <StatCard label="Score moyen" value="8.4/10" icon={<Star className="h-4.5 w-4.5" />} tone="blue" change="+0.3" changeKind="positive" delay={180} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Sessions par semaine" subtitle="12 dernières semaines">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="repBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                  <stop offset="100%" stopColor="hsl(var(--primary-light))" stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="s" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "hsl(var(--primary) / 0.06)" }} contentStyle={tooltipStyle} />
              <Bar dataKey="v" name="Sessions" fill="url(#repBar)" radius={[6, 6, 4, 4]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Répartition par pathologie" subtitle="Ce mois">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pathologyData} dataKey="v" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={2}>
                {pathologyData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="surface-card mt-6 p-5 animate-fade-up">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground">Rapports récents</h2>
          <span className="text-xs font-medium text-muted-foreground">{reports.length} rapports</span>
        </div>
        <ul className="divide-y divide-border/60">
          {reports.map((r, i) => (
            <li key={i} className="flex items-center justify-between gap-4 py-3 transition hover:bg-muted/40 hover:px-2 rounded-lg">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-foreground">{r.title}</div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {r.date}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider", r.tagClass)}>{r.tag}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" title="Voir" className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-primary/10 hover:text-primary"><Eye className="h-4 w-4" /></button>
                <button type="button" onClick={() => toast.success("Téléchargement du PDF…")} className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20">
                  <Download className="h-3.5 w-3.5" /> PDF
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ChatbotFab />
    </>
  );
}
