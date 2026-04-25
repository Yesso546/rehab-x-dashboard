import { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "purple" | "blue" | "green" | "orange";
type ChangeKind = "positive" | "negative" | "neutral";

const toneClasses: Record<Tone, string> = {
  purple: "bg-primary/12 text-primary",
  blue: "bg-sky-100 text-sky-600",
  green: "bg-success/15 text-success",
  orange: "bg-warning/15 text-warning",
};

export function StatCard({
  label,
  value,
  icon,
  tone = "purple",
  change,
  changeLabel,
  changeKind = "neutral",
  highlight = false,
  delay = 0,
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
  tone?: Tone;
  change?: string;
  changeLabel?: string;
  changeKind?: ChangeKind;
  highlight?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={cn(
        "surface-card hover-lift group relative overflow-hidden p-5 animate-fade-up",
        highlight && "bg-gradient-button text-primary-foreground border-transparent shadow-glow",
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl transition-opacity duration-500",
          highlight ? "bg-white/30 opacity-60" : "bg-primary/10 opacity-0 group-hover:opacity-100",
        )}
      />

      <div className="flex items-start justify-between">
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-wider",
            highlight ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {label}
        </span>
        <div
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl transition group-hover:scale-110",
            highlight ? "bg-white/20 text-white" : toneClasses[tone],
          )}
        >
          {icon}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 text-3xl font-bold tracking-tight tabular-nums",
          highlight ? "text-white" : "text-foreground",
        )}
      >
        {value}
      </div>

      {change && (
        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5",
              highlight && "bg-white/20 text-white",
              !highlight && changeKind === "positive" && "bg-success/12 text-success",
              !highlight && changeKind === "negative" && "bg-destructive/10 text-destructive",
              !highlight && changeKind === "neutral" && "bg-muted text-muted-foreground",
            )}
          >
            {changeKind === "positive" && <ArrowUpRight className="h-3 w-3" />}
            {changeKind === "negative" && <ArrowDownRight className="h-3 w-3" />}
            {change}
          </span>
          {changeLabel && (
            <span className={cn(highlight ? "text-white/70" : "text-muted-foreground")}>{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
