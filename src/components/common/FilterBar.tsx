import { ReactNode } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type FilterTab = { value: string; label: string; count?: number };

export function FilterBar({
  search,
  onSearchChange,
  placeholder = "Rechercher…",
  tabs,
  activeTab,
  onTabChange,
  rightSlot,
}: {
  search: string;
  onSearchChange: (v: string) => void;
  placeholder?: string;
  tabs?: FilterTab[];
  activeTab?: string;
  onTabChange?: (v: string) => void;
  rightSlot?: ReactNode;
}) {
  return (
    <div className="surface-card mb-6 animate-fade-up p-4">
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="focus-ring h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm placeholder:text-muted-foreground"
        />
      </div>

      {tabs && tabs.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-1 flex-wrap gap-1 rounded-xl bg-muted p-1">
            {tabs.map((t) => {
              const active = t.value === activeTab;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => onTabChange?.(t.value)}
                  className={cn(
                    "flex-1 min-w-fit rounded-lg px-3 py-2 text-xs font-semibold transition",
                    active
                      ? "bg-card text-foreground shadow-soft"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                  {typeof t.count === "number" && (
                    <span className={cn("ml-1.5 text-[11px]", active ? "text-primary" : "text-muted-foreground/70")}>
                      ({t.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {rightSlot}
        </div>
      )}
    </div>
  );
}
