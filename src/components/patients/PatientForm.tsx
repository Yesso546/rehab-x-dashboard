import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Store, type Patient } from "@/lib/store";

type PatientFormValues = Omit<Patient, "id" | "lastSession">;

export function PatientForm({ initial, mode, id }: { initial: PatientFormValues; mode: "new" | "edit"; id?: string }) {
  const navigate = useNavigate();
  const [v, setV] = useState<PatientFormValues>(initial);
  const set = <K extends keyof PatientFormValues>(k: K, value: PatientFormValues[K]) => setV((s) => ({ ...s, [k]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "new") {
      Store.add("patients", { ...v, lastSession: "Jamais" });
      toast.success("Patient ajouté avec succès");
    } else if (id) {
      Store.update("patients", id, v);
      toast.success("Patient mis à jour");
    }
    navigate("/patients");
  };

  return (
    <form id="patient-form" onSubmit={onSubmit} className="surface-card mx-auto max-w-3xl space-y-5 p-6 sm:p-8 animate-fade-up">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" required>
          <input type="text" required value={v.name} onChange={(e) => set("name", e.target.value)} placeholder="Ex: Marie Dupont" className={inputCls} />
        </Field>
        <Field label="Âge" required>
          <input type="number" required value={v.age} onChange={(e) => set("age", e.target.value)} placeholder="35" className={inputCls} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Genre">
          <select value={v.gender} onChange={(e) => set("gender", e.target.value as "M" | "F")} className={inputCls}>
            <option value="M">Homme</option>
            <option value="F">Femme</option>
          </select>
        </Field>
        <Field label="Pathologie" required>
          <input type="text" required value={v.condition} onChange={(e) => set("condition", e.target.value)} placeholder="Ex: Gonarthrose" className={inputCls} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" required>
          <input type="email" required value={v.email} onChange={(e) => set("email", e.target.value)} placeholder="email@exemple.com" className={inputCls} />
        </Field>
        <Field label="Téléphone" required>
          <input type="text" required value={v.phone} onChange={(e) => set("phone", e.target.value)} placeholder="06 XX XX XX XX" className={inputCls} />
        </Field>
      </div>
      <Field label="Statut">
        <select value={v.status} onChange={(e) => set("status", e.target.value as "Actif" | "Inactif")} className={inputCls}>
          <option>Actif</option>
          <option>Inactif</option>
        </select>
      </Field>
      <Field label="Adresse">
        <input type="text" value={v.address} onChange={(e) => set("address", e.target.value)} className={inputCls} />
      </Field>

      <Field label="Documents (Prescriptions, IRM…)">
        <label className="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-8 text-center transition hover:border-primary/50 hover:bg-primary/5">
          <Upload className="h-6 w-6 text-muted-foreground transition group-hover:text-primary" />
          <span className="text-sm font-medium text-muted-foreground">
            Cliquez pour uploader <span className="text-primary">ou glissez-déposez</span>
          </span>
          <input type="file" multiple className="sr-only" />
        </label>
      </Field>

      <Field label="Notes cliniques">
        <textarea
          rows={4}
          value={v.notes}
          onChange={(e) => set("notes", e.target.value)}
          className={`${inputCls} resize-none`}
        />
      </Field>
    </form>
  );
}

const inputCls =
  "focus-ring h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground transition hover:border-primary/40";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <div className="[&>textarea]:h-auto [&>textarea]:py-3">{children}</div>
    </div>
  );
}

export const emptyPatient: PatientFormValues = {
  name: "", age: "", gender: "M", email: "", condition: "",
  status: "Actif", phone: "", address: "", notes: "",
};
