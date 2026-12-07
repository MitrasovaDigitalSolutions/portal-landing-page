"use client";

import { FileText, Layers } from "lucide-react";
import { SmartImage } from "@/components/shared/smart-image";
import { Badge } from "@/components/ui/badge";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDocumentExtensionLabel } from "@/features/services/utils/service-form";
import type { ServiceItem, ServiceType } from "@/types/cms.types";
import { resolveMediaUrl } from "@/utils/media";

const PRICE_FORMATTER = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function formatServicePrice(price: number | null): string | null {
  if (price === null || !Number.isFinite(price)) {
    return null;
  }
  return PRICE_FORMATTER.format(price);
}

export function buildServiceColumns(
  types: ServiceType[]
): DataTableColumnDef<ServiceItem>[] {
  return [
    {
      accessorKey: "name",
      header: "Layanan",
      cell: ({ row }) => {
        const item = row.original;
        const thumbUrl = resolveMediaUrl(
          item.thumbnail_url ?? item.thumbnail_path
        );
        const docSource = item.document_url ?? item.document_path;
        return (
          <div className="flex max-w-md items-center gap-3">
            {thumbUrl ? (
              <SmartImage
                src={thumbUrl}
                alt={item.name}
                width={40}
                height={40}
                className="size-10 shrink-0 rounded-xl border border-slate-200 dark:border-slate-800 object-cover"
              />
            ) : (
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-slate-400">
                <Layers className="size-4" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                  {item.name}
                </p>
                {docSource ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <FileText className="size-2.5" />
                    <span>{getDocumentExtensionLabel(docSource)}</span>
                  </span>
                ) : null}
              </div>
              <p className="line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                {item.short_desc}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      id: "service_type",
      accessorFn: (row) => row.service_type?.name ?? "-",
      header: "Tipe Layanan",
      cell: ({ row }) => {
        const typeName =
          row.original.service_type?.name ??
          types.find((t) => t.id === row.original.service_type_id)?.name ??
          "—";
        return <Badge variant="secondary">{typeName}</Badge>;
      },
    },
    {
      accessorKey: "price",
      header: "Harga Mulai",
      meta: { cellClassName: "tabular-nums whitespace-nowrap" },
      cell: ({ row }) => {
        const formatted = formatServicePrice(row.original.price);
        if (!formatted) {
          return <span className="text-slate-400">—</span>;
        }
        return (
          <div className="flex items-baseline gap-1">
            <span className="font-semibold text-slate-900 dark:text-slate-100">{formatted}</span>
            {row.original.price_note ? (
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {row.original.price_note}
              </span>
            ) : null}
          </div>
        );
      },
    },
    {
      accessorKey: "order",
      header: "Urutan",
      meta: { headerClassName: "w-24", cellClassName: "tabular-nums" },
      cell: ({ row }) => (
        <span className="font-semibold text-slate-600 dark:text-slate-400">
          #{row.original.order}
        </span>
      ),
    },
    {
      id: "featured",
      accessorFn: (row) => (row.is_featured ? "unggulan" : "standar"),
      header: "Highlight",
      cell: ({ row }) =>
        row.original.is_featured ? (
          <StatusBadge status="featured" showDot={false} />
        ) : (
          <span className="text-[11px] text-slate-400">Standar</span>
        ),
    },
    {
      id: "status",
      accessorFn: (row) => (row.is_active ? "active" : "inactive"),
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge status={row.original.is_active ? "active" : "inactive"} />
      ),
    },
  ];
}
