// Lightweight client-side auth shim — mirrors the original localStorage role flags.
// NOTE: this is presentation-only auth (no backend). Replace with Lovable Cloud
// auth later if real authentication is needed.

const KEY_AUTHED = "rehab-x-authed";
const KEY_ROLE = "rehab-x-role";
const KEY_INITIALS = "rehab-x-initials";

export type Role = "user" | "admin" | "superadmin";

export const auth = {
  isAuthed: () => typeof window !== "undefined" && localStorage.getItem(KEY_AUTHED) === "true",
  getRole: (): Role => (typeof window === "undefined" ? "user" : (localStorage.getItem(KEY_ROLE) as Role) || "user"),
  getInitials: () => (typeof window === "undefined" ? "U" : localStorage.getItem(KEY_INITIALS) || "U"),
  signIn: (email: string, role: Role = "admin") => {
    const initials = email.split("@")[0].slice(0, 2).toUpperCase() || "U";
    localStorage.setItem(KEY_AUTHED, "true");
    localStorage.setItem(KEY_ROLE, role);
    localStorage.setItem(KEY_INITIALS, initials);
  },
  signOut: () => {
    localStorage.removeItem(KEY_AUTHED);
    localStorage.removeItem(KEY_ROLE);
    localStorage.removeItem(KEY_INITIALS);
  },
};
