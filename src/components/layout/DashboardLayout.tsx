import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Users, Activity, AppWindow, Headset, Building2,
  UserCog, FileBarChart2, Menu, LogOut, Search, Bell, ChevronsLeft,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const navMain = [
  { to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/sessions", label: "Sessions", icon: Activity },
  { to: "/applications", label: "Applications", icon: AppWindow },
  { to: "/vr-devices", label: "Casques VR", icon: Headset },
  { to: "/reports", label: "Rapports", icon: FileBarChart2 },
];

const navAdmin = [
  { to: "/personnel", label: "Personnel", icon: UserCog },
  { to: "/organisations", label: "Organisations", icon: Building2 },
];

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState<boolean>(
    () => typeof window !== "undefined" && localStorage.getItem("rehab-x-sidebar") === "collapsed",
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const initials = auth.getInitials();

  useEffect(() => {
    localStorage.setItem("rehab-x-sidebar", collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  const handleSignOut = () => {
    auth.signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient glow background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(800px 400px at 12% 10%, hsl(var(--primary) / 0.08), transparent 60%), radial-gradient(700px 380px at 95% 110%, hsl(var(--primary-glow) / 0.10), transparent 60%)",
        }}
      />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-sidebar text-sidebar-foreground shadow-sidebar",
          "transition-[width,transform] duration-300 ease-out",
          "rounded-br-3xl",
          collapsed ? "w-[70px]" : "w-[220px]",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-4 pt-5 pb-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12l2 2 4-4" />
            </svg>
          </div>
          {!collapsed && <h2 className="whitespace-nowrap text-lg font-bold tracking-tight">Rehab X</h2>}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Étendre le menu" : "Réduire le menu"}
            className="ml-auto hidden h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 lg:flex"
          >
            <ChevronsLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-2.5 pb-6">
          <NavSection title="MENU" collapsed={collapsed} items={navMain} onNavigate={() => setMobileOpen(false)} />
          <NavSection title="ADMINISTRATION" collapsed={collapsed} items={navAdmin} onNavigate={() => setMobileOpen(false)} />
        </nav>

        {/* Help / sign out */}
        <div className="px-3 pb-5">
          <button
            type="button"
            onClick={handleSignOut}
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-5 w-5 transition group-hover:-translate-x-0.5" />
            {!collapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div
        className={cn(
          "min-h-screen transition-[padding] duration-300",
          collapsed ? "lg:pl-[70px]" : "lg:pl-[220px]",
        )}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 border-b border-border/60 bg-background/70 backdrop-blur-xl">
          <div className="flex h-full items-center gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card text-foreground/70 transition hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative hidden flex-1 max-w-md sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Rechercher patients, sessions, apps…"
                className="focus-ring h-10 w-full rounded-full border border-border/60 bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground"
              />
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card text-foreground/70 transition hover:bg-muted"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-glow-pulse" />
              </button>
              <div className="flex h-10 items-center gap-2 rounded-full border border-border/60 bg-card pl-1 pr-3 text-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-button text-xs font-semibold text-primary-foreground shadow-glow">
                  {initials}
                </div>
                <span className="hidden font-medium md:inline">Praticien</span>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavSection({
  title,
  items,
  collapsed,
  onNavigate,
}: {
  title: string;
  collapsed: boolean;
  onNavigate: () => void;
  items: { to: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
}) {
  return (
    <div>
      {!collapsed && (
        <div className="px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
          {title}
        </div>
      )}
      <ul className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-medium",
                  "text-white/70 transition-all duration-300 ease-out",
                  "hover:translate-x-1 hover:bg-white/10 hover:text-white",
                  isActive && "bg-white/15 text-white shadow-[inset_0_0_0_1px_hsl(0_0%_100%/0.18)]",
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0 transition group-hover:scale-110" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
