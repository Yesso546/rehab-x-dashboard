import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { auth } from "@/lib/auth";
import heroImage from "@/assets/rehab/login_hero.png";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("docteur@kineflow.fr");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState<"user" | "admin" | "superadmin">("admin");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.includes("@") || password.length < 6) {
      setError("Veuillez saisir un email valide et un mot de passe d'au moins 6 caractères.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 650));
    auth.signIn(email, role);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-2">
      {/* LEFT — Hero */}
      <div className="relative hidden overflow-hidden bg-gradient-hero lg:flex lg:flex-col lg:justify-between lg:p-10">
        {/* Ambient glow layer */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(600px 400px at 20% 15%, hsl(var(--primary-glow) / 0.35), transparent 60%), radial-gradient(500px 350px at 90% 90%, hsl(var(--primary) / 0.30), transparent 60%)",
          }}
        />
        {/* Hero image */}
        <img
          src={heroImage}
          alt="Rééducation en réalité virtuelle"
          className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-primary-deep/20 to-transparent" />

        {/* Brand */}
        <div className="relative flex items-center gap-3 text-white animate-fade-in">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-tight">Rehab X</h2>
        </div>

        {/* Hero content */}
        <div className="relative max-w-lg text-white animate-fade-up">
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            Redefining the
            <br />
            <em className="font-extrabold not-italic text-gradient-primary bg-gradient-to-r from-white to-primary-light bg-clip-text text-transparent">
              Future of Rehab.
            </em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/80">
            Step into an immersive therapeutic environment designed to accelerate recovery through advanced spatial
            computing and neuro-responsive gamification.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["AK", "ML", "JP"].map((i) => (
                <div
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-deep bg-white/15 text-xs font-semibold text-white backdrop-blur"
                >
                  {i}
                </div>
              ))}
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-deep bg-primary text-xs font-semibold text-white">
                +
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-white">Join 2,400+ Practitioners</div>
              <div className="text-sm text-warning">★★★★★</div>
            </div>
          </div>
        </div>

        <div className="relative text-xs text-white/50">© 2026 Rehab X — Plateforme de rééducation VR</div>
      </div>

      {/* RIGHT — Form */}
      <div className="relative flex items-center justify-center p-6 sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 lg:hidden"
          style={{
            background:
              "radial-gradient(500px 350px at 50% -10%, hsl(var(--primary) / 0.18), transparent 60%)",
          }}
        />
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md animate-fade-up rounded-3xl border border-border/60 bg-card/80 p-8 shadow-soft-lg backdrop-blur-xl sm:p-10"
        >
          {/* Mobile brand */}
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-button text-primary-foreground shadow-glow">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l2 2 4-4" />
              </svg>
            </div>
            <h2 className="text-lg font-bold tracking-tight">Rehab X</h2>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground">Bon retour</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Connectez-vous à votre espace kiné</p>

          {/* Email */}
          <div className="mt-7">
            <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Email
            </label>
            <div className="group relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-primary" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="docteur@kineflow.fr"
                className="focus-ring h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm font-medium transition placeholder:text-muted-foreground hover:border-primary/40"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Mot de passe
              </label>
              <a href="#" className="text-xs font-medium text-primary transition hover:text-primary-dark">
                Mot de passe oublié ?
              </a>
            </div>
            <div className="group relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-primary" />
              <input
                id="password"
                type={showPw ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="focus-ring h-12 w-full rounded-xl border border-border bg-background pl-11 pr-11 text-sm font-medium transition placeholder:text-muted-foreground hover:border-primary/40"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Role (demo) */}
          <div className="mt-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Rôle (démo)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { v: "user", label: "Kiné" },
                { v: "admin", label: "Admin" },
                { v: "superadmin", label: "Super admin" },
              ] as const).map((r) => (
                <button
                  key={r.v}
                  type="button"
                  onClick={() => setRole(r.v)}
                  className={
                    "focus-ring h-10 rounded-xl border text-xs font-semibold transition " +
                    (role === r.v
                      ? "border-primary bg-primary/10 text-primary shadow-glow"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground")
                  }
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 animate-fade-in rounded-xl border border-destructive/30 bg-destructive-bg px-3.5 py-2.5 text-sm font-medium text-destructive"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-gradient focus-ring mt-7 flex h-12 w-full items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Connexion…
              </>
            ) : (
              <>
                Se connecter
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </>
            )}
          </button>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            © 2026 Rehab X — Plateforme de rééducation VR
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
