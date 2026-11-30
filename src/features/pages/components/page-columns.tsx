"use client";

import { ExternalLink, FileText, Home, Layers, Lock } from "lucide-react";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import type { PageSummary } from "@/types/cms.types";

function getSectionsCount(page: PageSummary): number {
  if (typeof page.sections_count === "number") {
    return page.sections_count;
  }
  return Array.isArray(page.sections) ? page.sections.length : 0;
}

function renderPageIcon(page: PageSummary): React.JSX.Element {
  if (page.slug === "home") {
    return <Home className="size-4" />;
  }
  if (page.is_redirect) {
    return <ExternalLink className="size-4" />;
  }
  return <FileText className="size-4" />;
}

function resolvePageSubtitle(page: PageSummary): string {
  if (page.is_redirect) {
    return page.redirect_url
      ? `Redirect ke ${page.redirect_url}`
      : "URL redirect belum diatur";
  }
  return page.meta_desc ?? page.meta_title ?? "Metadata SEO belum diatur";
}

export function buildPageColumns(
  onManageSections: (page: PageSummary) => void
): DataTableColumnDef<PageSummary>[] {
  return [
    {
      accessorKey: "title",
      header: "Halaman",
      cell: ({ row }) => {
        const page = row.original;
        const subtitle = resolvePageSubtitle(page);
        return (
          <div className="flex max-w-md items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-primary">
              {renderPageIcon(page)}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {page.title}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{subtitle}</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "slug",
      header: "Slug / Route",
      meta: { headerClassName: "w-44" },
      cell: ({ row }) => {
        const page = row.original;
        const isHome = page.slug === "home";
        const routeLabel = isHome ? "/" : `/${page.slug}`;
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
            {isHome ? <Lock className="size-3 text-slate-400" /> : null}
            <span>{routeLabel}</span>
          </span>
        );
      },
    },
    {
      id: "sections_count",
      accessorFn: (row) => (row.is_redirect ? -1 : getSectionsCount(row)),
      header: "Tipe / Section",
      meta: { headerClassName: "w-36" },
      cell: ({ row }) => {
        if (row.original.is_redirect) {
          return (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <ExternalLink className="size-3.5" />
              <span>Redirect</span>
            </span>
          );
        }

        const count = getSectionsCount(row.original);
        return (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onManageSections(row.original);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-card px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
          >
            <Layers className="size-3.5 text-primary" />
            <span>{count} section</span>
          </button>
        );
      },
    },
    {
      id: "status",
      accessorFn: (row) => (row.is_active ? "active" : "inactive"),
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge
          status={row.original.is_active ? "active" : "inactive"}
        />
      ),
    },
  ];
}
