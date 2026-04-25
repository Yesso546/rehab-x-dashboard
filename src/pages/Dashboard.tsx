import { useMemo } from "react";
import {
  Activity, AppWindow, CheckCircle2, Clock, Headset, LineChart as LineIcon, TrendingUp, Users,
  MessageCircle, CalendarDays,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { useStats } from "@/lib/store";

const successData = [
  { day: "Lun", v: 42 }, { day: "Mar", v: 58 }, { day: "Mer", v: 51 },
  { day: "Jeu", v: 73 }, { day: "Ven", v: 64 }, { day: "Sam", v: 38 }, { day: "Dim", v: 29 },
];

const newPatientsData = [
  { m: "Jan", v: 12 }, { m: "Fév", v: 18 }, { m: "Mar", v: 15 },
  { m: "Avr", v: 22 }, { m: "Mai", v: 28 }, { m: "Juin", v: 24 },
  { m: "Juil", v: 31 }, { m: "Août", v: 26 },
];

const totalSessionsData = [
  { m: "Jan", v: 120 }, { m: "Fév", v: 165 }, { m: "Mar", v: 198 },
  { m: "Avr", v: 232 }, { m: "Mai", v: 281 }, { m: "Juin", v: 312 },
  { m: "Juil", v: 358 }, { m: "Août", v: 410 },
];

const tooltipStyle = {
  background: "hsl(var(--popover))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 12,
  boxShadow: "var(--shadow-md)",
  fontSize: 12,
  padding: "8px 10px",
};

export default function Dashboard() {
  const stats = useStats();
  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [],
  );

  return (
    <>
      <PageHeader
        title="Tableau de bord"
        subtitle={`Vue d'ensemble de votre activité — ${todayLabel}`}
        actions={
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
            <CalendarDays className="h-3.5 w-3.5 text-primary" />
            Dernière mise à jour : <strong className="font-semibold text-foreground">aujourd'hui</strong>
          </span>
        }
      />

      {/* Stats Row 1 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          highlight
          label="Total Sessions"
          value={(stats.totalSessions + 1250).toLocaleString("fr-FR")}
          icon={<Activity className="h-4.5 w-4.5" />}
          change="+55%"
          changeLabel="vs semaine dernière"
          changeKind="positive"
          delay={0}
        />
        <StatCard
          label="Total Patients"
          value={stats.totalPatients + 224}
          icon={<Users className="h-4.5 w-4.5" />}
          tone="purple"
          change="+3%"
          changeLabel="vs mois dernier"
          changeKind="positive"
          delay={60}
        />
        <StatCard
          label="Appareils VR"
          value={stats.devicesCount + 2}
          icon={<Headset className="h-4.5 w-4.5" />}
          tone="blue"
          change="2 en session"
          changeKind="neutral"
          delay={120}
        />
        <StatCard
          label="Applications"
          value={stats.appsCount - 8}
          icon={<AppWindow className="h-4.5 w-4.5" />}
          tone="green"
          change="+1 cette semaine"
          changeKind="positive"
          delay={180}
        />
      </div>

      {/* Stats Row 2 */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Taux de réussite"
          value="87%"
          icon={<CheckCircle2 className="h-4.5 w-4.5" />}
          tone="green"
          change="+5%"
          changeLabel="vs mois dernier"
          changeKind="positive"
          delay={0}
        />
        <StatCard
          label="Durée moy. session"
          value="22 min"
          icon={<Clock className="h-4.5 w-4.5" />}
          tone="orange"
          change="-2 min"
          changeLabel="vs avant"
          changeKind="negative"
          delay={60}
        />
        <StatCard
          label="Sessions aujourd'hui"
          value={stats.sessionsToday + 14}
          icon={<TrendingUp className="h-4.5 w-4.5" />}
          tone="purple"
          change="+8"
          changeLabel="vs hier"
          changeKind="positive"
          delay={120}
        />
        <StatCard
          label="Patients actifs"
          value={stats.activePatients + 39}
          icon={<LineIcon className="h-4.5 w-4.5" />}
          tone="purple"
          change="+12%"
          changeLabel="ce mois"
          changeKind="positive"
          delay={180}
        />
      </div>

      {/* Charts */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Sessions réussies" subtitle="Cette semaine" delay={0}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={successData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                  <stop offset="100%" stopColor="hsl(var(--primary-light))" stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "hsl(var(--primary) / 0.06)" }} contentStyle={tooltipStyle} />
              <Bar dataKey="v" name="Sessions" radius={[8, 8, 4, 4]} fill="url(#barFill)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Nouveaux patients" subtitle="Par mois" delay={80}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={newPatientsData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="v"
                name="Patients"
                stroke="hsl(var(--primary))"
                strokeWidth={2.5}
                dot={{ r: 3, strokeWidth: 2, fill: "hsl(var(--background))" }}
                activeDot={{ r: 5, strokeWidth: 0, fill: "hsl(var(--primary))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Total Sessions" subtitle="Tendance mensuelle" delay={160}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={totalSessionsData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="v"
                name="Sessions"
                stroke="hsl(var(--primary))"
                strokeWidth={2.5}
                fill="url(#areaFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Chatbot FAB */}
      <button
        type="button"
        aria-label="Ouvrir l'assistant"
        className="btn-gradient fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-glow animate-glow-pulse focus-ring"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </>
  );
}
