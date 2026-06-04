import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[var(--maxw)] flex-col items-start justify-between gap-4 px-6 py-10 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-semibold text-bg">
            {site.initials}
          </span>
          <span className="text-sm text-ink-soft">{site.name}</span>
        </div>
        <p className="text-sm text-ink-faint">
          © {new Date().getFullYear()} {site.name}. Built in Vancouver.
        </p>
      </div>
    </footer>
  );
}
