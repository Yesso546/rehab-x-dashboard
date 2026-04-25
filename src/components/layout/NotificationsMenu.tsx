import { useEffect, useRef, useState } from "react";
import { Bell, Activity, UserPlus, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Notif = {
  id: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
  tone: "primary" | "success" | "warning";
};

const seed: Notif[] = [
  {
    id: "1",
    icon: <Activity className="h-4 w-4" />,
    title: "Session terminée",
    body: "Jean Dupont a terminé sa session VR (Flexion Genou)",
    time: "Il y a 2 min",
    unread: true,
    tone: "primary",
  },
  {
    id: "2",
    icon: <UserPlus className="h-4 w-4" />,
    title: "Nouveau patient",
    body: "Sophie Martin a été ajoutée au registre",
    time: "Il y a 1 h",
    unread: true,
    tone: "success",
  },
  {
    id: "3",
    icon: <AlertTriangle className="h-4 w-4" />,
    title: "Casque VR — batterie faible",
    body: "Meta Quest 3 (#02) à 12 % — recharge nécessaire",
    time: "Il y a 3 h",
    tone: "warning",
  },
  {
    id: "4",
    icon: <CheckCircle2 className="h-4 w-4" />,
    title: "Rapport hebdomadaire prêt",
    body: "87 sessions cette semaine (+12 % vs semaine dernière)",
    time: "Hier",
    tone: "success",
  },
];

const toneStyle: Record<Notif["tone"], string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
};

export function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(seed);
  const ref = useRef<HTMLDivElement | null>(null);
  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        aria-expanded={open}
        className="focus-ring relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card text-foreground/70 transition hover:bg-muted hover:text-foreground"
      >
        <Bell className="h-4.5 w-4.5" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground shadow-glow animate-glow-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-[360px] origin-top-right animate-fade-in overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft-lg backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <div>
              <div className="text-sm font-bold text-foreground">Notifications</div>
              <div className="text-xs text-muted-foreground">
                {unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? "s" : ""}` : "Tout est à jour"}
              </div>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs font-semibold text-primary transition hover:text-primary-dark"
              >
                Tout marquer lu
              </button>
            )}
          </div>

          <ul className="max-h-[380px] overflow-y-auto">
            {items.map((n) => (
              <li
                key={n.id}
                className={cn(
                  "group flex cursor-pointer gap-3 border-b border-border/40 px-4 py-3 transition last:border-0 hover:bg-muted/40",
                  n.unread && "bg-primary/[0.03]",
                )}
              >
                <div className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", toneStyle[n.tone])}>
                  {n.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-semibold text-foreground">{n.title}</div>
                    {n.unread && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.body}</p>
                  <div className="mt-1 text-[11px] font-medium text-muted-foreground/80">{n.time}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border/60 px-4 py-2.5">
            <button
              type="button"
              className="w-full rounded-lg py-1.5 text-center text-xs font-semibold text-primary transition hover:bg-primary/5"
            >
              Voir toutes les notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
