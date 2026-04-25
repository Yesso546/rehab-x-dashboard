import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard, Users, Activity, AppWindow, Headset, Building2,
  UserCog, FileBarChart2, Menu, LogOut, Search, ChevronsLeft,
  Sparkles, BookOpen, Settings, User as UserIcon, ChevronDown, Sun, Moon,
} from "lucide-react";
import { auth, type Role } from "@/lib/auth";
import { useTheme } from "@/hooks/use-theme";
import { NotificationsMenu } from "./NotificationsMenu";
import { cn } from "@/lib/utils";

type NavItem = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Role[]; // who can see it
};

const navMain: NavItem[] = [
  { to: "/dashboard",    label: "Tableau de bord", icon: LayoutDashboard, roles: ["user", "admin", "superadmin"] },
  { to: "/patients",     label: "Patients",        icon: Users,           roles: ["user", "admin", "superadmin"] },
  { to: "/sessions",     label: "Sessions",        icon: Activity,        roles: ["user", "admin", "superadmin"] },
  { to: "/applications", label: "Applications",    icon: AppWindow,       roles: ["user", "admin", "superadmin"] },
  { to: "/vr-devices",   label: "Casques VR",      icon: Headset,         roles: ["user", "admin", "superadmin"] },
  { to: "/reports",      label: "Rapports",        icon: FileBarChart2,   roles: ["user", "admin", "superadmin"] },
];

const navAdmin: NavItem[] = [
  { to: "/personnel",     label: "Personnel",     icon: UserCog,   roles: ["admin", "superadmin"] },
  { to: "/organisations", label: "Organisations", icon: Building2, roles: ["superadmin"] },
];

const roleLabel: Record<Role, string> = {
  user: "Kinésithérapeute",
  admin: "Administrateur",
  superadmin: "Super administrateur",
};

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState<boolean>(
    () => typeof window !== "undefined" && localStorage.getItem("rehab-x-sidebar") === "collapsed",
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();
  const initials = auth.getInitials();
  const role = auth.getRole();
  const { theme, toggle: toggleTheme } = useTheme();

  useEffect(() => {
    localStorage.setItem("rehab-x-sidebar", collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  useEffect(() => {
    if (!profileOpen) return;
    const onClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProfileOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [profileOpen]);

  const handleSignOut = () => {
    auth.signOut();
    navigate("/", { replace: true });
  };

  const visibleMain = navMain.filter((i) => i.roles.includes(role));
  const visibleAdmin = navAdmin.filter((i) => i.roles.includes(role));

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
          collapsed ? "w-[70px]" : "w-[230px]",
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
        <nav className="flex-1 space-y-6 overflow-y-auto px-2.5 pb-4">
          <NavSection title="MENU" collapsed={collapsed} items={visibleMain} onNavigate={() => setMobileOpen(false)} />
          {visibleAdmin.length > 0 && (
            <NavSection title="ADMINISTRATION" collapsed={collapsed} items={visibleAdmin} onNavigate={() => setMobileOpen(false)} />
          )}
        </nav>

        {/* Footer: Upgrade card + Documentation */}
        <div className="space-y-2 px-3 pb-5">
          {!collapsed && role !== "superadmin" && (
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-3 shadow-[inset_0_0_0_1px_hsl(0_0%_100%/0.08)]">
              <div aria-hidden className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary-glow/40 blur-2xl" />
              <div className="relative flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="text-xs font-semibold text-white">Passez à Pro</div>
              </div>
              <p className="relative mt-2 text-[11px] leading-snug text-white/70">
                Débloquez l'IA avancée, exports illimités et support prioritaire.
              </p>
              <button
                type="button"
                className="relative mt-2.5 inline-flex h-8 w-full items-center justify-center rounded-lg bg-white text-[11px] font-bold uppercase tracking-wider text-primary-deep transition hover:bg-white/90"
              >
                Mettre à niveau
              </button>
            </div>
          )}

          {collapsed && role !== "superadmin" && (
            <button
              type="button"
              aria-label="Passer à Pro"
              className="flex h-10 w-full items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <Sparkles className="h-4.5 w-4.5" />
            </button>
          )}

          <a
            href="https://docs.lovable.dev"
            target="_blank"
            rel="noreferrer"
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <BookOpen className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Documentation</span>}
          </a>
        </div>
      </aside>

      {/* Main column */}
      <div
        className={cn(
          "min-h-screen transition-[padding] duration-300",
          collapsed ? "lg:pl-[70px]" : "lg:pl-[230px]",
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
              {/* Theme toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
                title={theme === "dark" ? "Mode clair" : "Mode sombre"}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card text-foreground/70 transition hover:bg-muted hover:text-foreground"
              >
                {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>

              {/* Settings */}
              <button
                type="button"
                aria-label="Paramètres"
                title="Paramètres"
                className="focus-ring hidden h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card text-foreground/70 transition hover:bg-muted hover:text-foreground sm:flex"
              >
                <Settings className="h-4.5 w-4.5" />
              </button>

              {/* Notifications */}
              <NotificationsMenu />

              {/* Profile dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  className="focus-ring flex h-10 items-center gap-2 rounded-full border border-border/60 bg-card pl-1 pr-2.5 text-sm transition hover:bg-muted"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-button text-xs font-semibold text-primary-foreground shadow-glow">
                    {initials}
                  </div>
                  <span className="hidden font-medium md:inline">{roleLabel[role]}</span>
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition", profileOpen && "rotate-180")} />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 origin-top-right animate-fade-in rounded-2xl border border-border/60 bg-card p-2 shadow-soft-lg backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-button text-sm font-semibold text-primary-foreground shadow-glow">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-foreground">{roleLabel[role]}</div>
                        <div className="truncate text-xs text-muted-foreground">Compte connecté</div>
                      </div>
                    </div>
                    <div className="my-1 h-px bg-border/60" />

                    <DropdownItem icon={<UserIcon className="h-4 w-4" />} label="Mon profil" onClick={() => setProfileOpen(false)} />
                    <DropdownItem icon={<Settings className="h-4 w-4" />} label="Paramètres" onClick={() => setProfileOpen(false)} />
                    {role !== "superadmin" && (
                      <DropdownItem
                        icon={<Sparkles className="h-4 w-4 text-primary" />}
                        label="Passer à Pro"
                        accent
                        onClick={() => setProfileOpen(false)}
                      />
                    )}
                    <DropdownItem
                      icon={<BookOpen className="h-4 w-4" />}
                      label="Documentation"
                      onClick={() => {
                        setProfileOpen(false);
                        window.open("https://docs.lovable.dev", "_blank");
                      }}
                    />

                    <div className="my-1 h-px bg-border/60" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setProfileOpen(false);
                        handleSignOut();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition hover:bg-destructive-bg"
                    >
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </button>
                  </div>
                )}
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

function DropdownItem({
  icon,
  label,
  onClick,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  accent?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
        accent
          ? "text-primary hover:bg-primary/10"
          : "text-foreground hover:bg-muted",
      )}
    >
      {icon}
      {label}
    </button>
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
