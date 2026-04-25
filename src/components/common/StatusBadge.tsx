import { cn } from "@/lib/utils";

type Tone = "active" | "inactive" | "running" | "completed" | "cancelled" | "neutral";

const toneClasses: Record<Tone, string> = {
  active: "bg-success-bg text-success border-success/20",
  inactive: "bg-muted text-muted-foreground border-border",
  running: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-success-bg text-success border-success/20",
  cancelled: "bg-destructive-bg text-destructive border-destructive/20",
  neutral: "bg-muted text-foreground border-border",
};

export function StatusBadge({
  children,
  tone = "neutral",
  pulse = false,
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider",
        toneClasses[tone],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full bg-current",
          pulse && "animate-pulse",
        )}
      />
      {children}
    </span>
  );
}

export function statusToTone(status: string): Tone {
  const s = status.toLowerCase();
  if (s.includes("actif") || s.includes("active") || s.includes("disponible")) return "active";
  if (s.includes("inactif") || s.includes("offline") || s.includes("hors")) return "inactive";
  if (s.includes("cours") || s.includes("session")) return "running";
  if (s.includes("termin")) return "completed";
  if (s.includes("annul")) return "cancelled";
  return "neutral";
}
