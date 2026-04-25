// REHAB X — localStorage-backed data store (port of original js/store.js)
// Same shape, same default seed data, same event contract.

export type Patient = {
  id: string;
  name: string;
  age: string;
  gender: "M" | "F";
  email: string;
  condition: string;
  status: "Actif" | "Inactif";
  lastSession: string;
  phone: string;
  address: string;
  notes: string;
};

export type Session = {
  id: string;
  patientId: string;
  patientName: string;
  duration: string;
  app: string;
  exercise: string;
  device: string;
  status: "En cours" | "Terminée" | "Annulée";
  notes: string;
  date: string;
};

export type Personnel = {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: "Actif" | "Inactif";
};

export type Organisation = {
  id: string;
  name: string;
  status: "Actif" | "Inactif";
  country: string;
  code: string;
  phone: string;
  admin: string;
  license: string;
};

export type DB = {
  patients: Patient[];
  sessions: Session[];
  personnel: Personnel[];
  organisations: Organisation[];
};

const DB_KEY = "rehab-x-db-v1";
const DB_VERSION_KEY = "rehab-x-db-version";
const CURRENT_VERSION = "3";

const now = () => new Date().toISOString();

const defaultData: DB = {
  patients: [
    { id: "1", name: "Jean Dupont", age: "42", gender: "M", email: "j.dupont@email.com", condition: "Rupture LCA", status: "Actif", lastSession: "Hier", phone: "+33 6 12 34 56 78", address: "12 Rue des Lilas, Paris", notes: "Rééducation post-opératoire LCA genou droit. Bons progrès." },
    { id: "2", name: "Marie Curie", age: "37", gender: "F", email: "m.curie@email.com", condition: "Entorse cheville", status: "Inactif", lastSession: "Il y a 3 jours", phone: "+33 6 98 76 54 32", address: "5 Ave Victor Hugo, Lyon", notes: "Entorse sévère. En attente de reprise." },
    { id: "3", name: "Sophie Martin", age: "55", gender: "F", email: "s.martin@email.com", condition: "Tendinite épaule", status: "Actif", lastSession: "Aujourd'hui", phone: "+33 7 11 22 33 44", address: "8 Bd Michelet, Marseille", notes: "Tendinopathie rotateurs coiffe. Exercices progressifs." },
    { id: "4", name: "Lucas Bernard", age: "29", gender: "M", email: "l.bernard@email.com", condition: "Lombalgie chronique", status: "Actif", lastSession: "La semaine dernière", phone: "+33 6 55 44 33 22", address: "22 Rue du Port, Bordeaux", notes: "Douleurs lombaires chroniques. Protocole de renforcement." },
    { id: "5", name: "Amélie Rousseau", age: "48", gender: "F", email: "a.rousseau@email.com", condition: "Fracture poignet", status: "Actif", lastSession: "Avant-hier", phone: "+33 6 77 88 99 00", address: "3 Allée des Roses, Nantes", notes: "Fracture du radius. Rééducation motricité fine." },
    { id: "6", name: "Pierre Moreau", age: "63", gender: "M", email: "p.moreau@email.com", condition: "Prothèse genou", status: "Inactif", lastSession: "Il y a 2 semaines", phone: "+33 6 11 22 33 55", address: "17 Cours Mirabeau, Aix", notes: "Post-prothèse genou total. Suivi de mobilité." },
  ],
  sessions: [
    { id: "1", patientId: "1", patientName: "Jean Dupont", duration: "00:18:45", app: "Motion Tracker", exercise: "Flexion Genou", device: "Meta Quest 3S", status: "En cours", notes: "Bonne amplitude de mouvement. Amélioration nette.", date: now() },
    { id: "2", patientId: "3", patientName: "Sophie Martin", duration: "00:22:30", app: "Balance Guard", exercise: "Appui Unipodal", device: "Meta Quest 3", status: "Terminée", notes: "Équilibre en progrès constant. Bilan positif.", date: new Date(Date.now() - 3600000).toISOString() },
    { id: "3", patientId: "5", patientName: "Amélie Rousseau", duration: "00:15:00", app: "Zen Garden", exercise: "Pincer-Relâcher", device: "Meta Quest 3", status: "Terminée", notes: "Motricité fine améliorée.", date: new Date(Date.now() - 7200000).toISOString() },
    { id: "4", patientId: "4", patientName: "Lucas Bernard", duration: "00:30:00", app: "Spine Align", exercise: "Gainage lombaire", device: "Meta Quest Pro", status: "En cours", notes: "Bonne tolérance à l'effort.", date: new Date(Date.now() - 1800000).toISOString() },
  ],
  personnel: [
    { id: "1", name: "Dr. Jeanne Vidal", role: "Kiné Chef", email: "j.vidal@rehab.fr", phone: "+33 6 11 22 33 44", status: "Actif" },
    { id: "2", name: "Thomas Durand", role: "Assistant Kiné", email: "td@rehab.fr", phone: "+33 6 22 33 44 55", status: "Actif" },
    { id: "3", name: "Dr. Fatima Benali", role: "Médecin Coordinateur", email: "f.benali@rehab.fr", phone: "+33 6 33 44 55 66", status: "Actif" },
  ],
  organisations: [
    { id: "1", name: "Clinique du Sport Paris", status: "Actif", country: "France", code: "+33", phone: "1 23 45 67 89", admin: "M. Fournier", license: "Pro" },
    { id: "2", name: "Rehab Center Tunis", status: "Actif", country: "Tunisia", code: "+216", phone: "71 234 567", admin: "Mme. Ben Salah", license: "Pro" },
  ],
};

function safeStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try { return window.localStorage; } catch { return null; }
}

function loadDB(): DB {
  const ls = safeStorage();
  if (!ls) return structuredClone(defaultData);
  const version = ls.getItem(DB_VERSION_KEY);
  if (version !== CURRENT_VERSION) {
    ls.setItem(DB_VERSION_KEY, CURRENT_VERSION);
    saveDB(defaultData);
    return structuredClone(defaultData);
  }
  const raw = ls.getItem(DB_KEY);
  if (!raw) {
    saveDB(defaultData);
    return structuredClone(defaultData);
  }
  try { return JSON.parse(raw) as DB; }
  catch { saveDB(defaultData); return structuredClone(defaultData); }
}

function saveDB(data: DB) {
  const ls = safeStorage();
  if (!ls) return;
  ls.setItem(DB_KEY, JSON.stringify(data));
}

function genId() { return Math.random().toString(36).slice(2, 11); }

function emit(detail: unknown) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("rehab-store-updated", { detail }));
  }
}

export const Store = {
  getAll: <K extends keyof DB>(table: K): DB[K] => loadDB()[table] ?? ([] as unknown as DB[K]),
  getById: <K extends keyof DB>(table: K, id: string): DB[K][number] | null =>
    ((loadDB()[table] as Array<DB[K][number]>).find((it) => (it as { id: string }).id === id) as DB[K][number] | undefined) ?? null,
  add: <K extends keyof DB>(table: K, item: Partial<DB[K][number]>) => {
    const db = loadDB();
    const list = db[table] as Array<Record<string, unknown>>;
    const next = { id: genId(), date: now(), ...item } as DB[K][number];
    list.push(next as Record<string, unknown>);
    saveDB(db);
    emit({ table, action: "add", item: next });
    return next;
  },
  update: <K extends keyof DB>(table: K, id: string, updates: Partial<DB[K][number]>) => {
    const db = loadDB();
    const list = db[table] as Array<{ id: string }>;
    const i = list.findIndex((it) => it.id === id);
    if (i === -1) return null;
    list[i] = { ...list[i], ...updates };
    saveDB(db);
    emit({ table, action: "update", id, item: list[i] });
    return list[i];
  },
  remove: <K extends keyof DB>(table: K, id: string) => {
    const db = loadDB();
    const list = db[table] as Array<{ id: string }>;
    const i = list.findIndex((it) => it.id === id);
    if (i === -1) return false;
    list.splice(i, 1);
    saveDB(db);
    emit({ table, action: "remove", id });
    return true;
  },
  getStats: () => {
    const db = loadDB();
    const activePatients = db.patients.filter((p) => p.status === "Actif").length;
    const today = new Date().toISOString().split("T")[0];
    const sessionsToday = db.sessions.filter((s) => s.date?.startsWith(today)).length;
    return {
      totalSessions: db.sessions.length,
      totalPatients: db.patients.length,
      activePatients,
      sessionsToday,
      appsCount: 12,
      devicesCount: 6,
    };
  },
  reset: () => {
    saveDB(defaultData);
    emit({ action: "reset" });
  },
};

// React hook to subscribe to a table reactively.
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const handler = () => cb();
  window.addEventListener("rehab-store-updated", handler);
  return () => window.removeEventListener("rehab-store-updated", handler);
}

export function useTable<K extends keyof DB>(table: K): DB[K] {
  const [snapshot, setSnapshot] = useState<DB[K]>(() => Store.getAll(table));
  useEffect(() => {
    const handler = () => setSnapshot(Store.getAll(table));
    window.addEventListener("rehab-store-updated", handler);
    return () => window.removeEventListener("rehab-store-updated", handler);
  }, [table]);
  return snapshot;
}

// Cache the stats snapshot so useSyncExternalStore receives a stable reference
// between renders (it only changes when the store emits an update).
let statsCache: ReturnType<typeof Store.getStats> = Store.getStats();
if (typeof window !== "undefined") {
  window.addEventListener("rehab-store-updated", () => {
    statsCache = Store.getStats();
  });
}
const getStatsSnapshot = () => statsCache;

export function useStats() {
  return useSyncExternalStore(subscribe, getStatsSnapshot, getStatsSnapshot);
}
