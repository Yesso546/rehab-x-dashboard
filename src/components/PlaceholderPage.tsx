import { PageHeader } from "@/components/layout/PageHeader";
import { Construction } from "lucide-react";

export function PlaceholderPage({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="surface-card animate-fade-up flex flex-col items-center justify-center gap-3 p-12 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-button text-primary-foreground shadow-glow">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-semibold">Page en cours de portage</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Cette page est en train d'être portée vers la nouvelle architecture React. La structure, le contenu et le
          design d'origine seront strictement préservés.
        </p>
      </div>
    </>
  );
}
