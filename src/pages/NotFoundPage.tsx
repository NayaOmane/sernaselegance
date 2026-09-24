import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent mb-6">
        <Compass className="h-8 w-8 stroke-[1.5]" />
      </div>
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-sans font-extrabold text-3xl uppercase tracking-tight text-foreground sm:text-4xl">
        This Silhouette Does Not Exist.
      </h1>
      <p className="mt-3 max-w-md font-sans text-sm text-muted-foreground leading-relaxed">
        The page you are looking for might have been moved or is currently unavailable in our dispatch archives.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent hover:border-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return Home
        </Link>
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 border border-border bg-background px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-foreground"
        >
          Browse Collection
        </Link>
      </div>
    </section>
  );
}
