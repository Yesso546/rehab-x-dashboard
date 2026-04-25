import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground animate-fade-in">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={i}>
            {item.to && !last ? (
              <Link to={item.to} className="transition hover:text-primary">{item.label}</Link>
            ) : (
              <span className={last ? "font-semibold text-foreground" : ""}>{item.label}</span>
            )}
            {!last && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
          </Fragment>
        );
      })}
    </nav>
  );
}
