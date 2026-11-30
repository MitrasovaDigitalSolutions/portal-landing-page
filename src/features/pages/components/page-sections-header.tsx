"use client";

import { ArrowLeft, Edit2, ExternalLink, Lock, Plus } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import type { PageDetail } from "@/types/cms.types";

interface PageSectionsHeaderProps {
  page: PageDetail;
  onEditPage: () => void;
}

export function PageSectionsHeader({
  page,
  onEditPage,
}: PageSectionsHeaderProps): React.JSX.Element {
  const isRedirect = Boolean(page.is_redirect);

  return (
    <>
      <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <Link
          href="/pages"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>Kembali ke Daftar Halaman</span>
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                {page.title}
              </h1>
              <Badge
                variant="secondary"
                className="gap-1 rounded-md font-mono text-[11px]"
              >
                {page.slug === "home" ? <Lock className="size-3" /> : null}
                /{page.slug}
              </Badge>
              {isRedirect ? (
                <Badge
                  variant="outline"
                  className="gap-1 rounded-md border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
                >
                  <ExternalLink className="size-3" />
                  <span>Redirect</span>
                </Badge>
              ) : null}
              <StatusBadge status={page.is_active ? "active" : "inactive"} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {isRedirect
                ? `Halaman /${page.slug} dikonfigurasi sebagai redirect eksternal.`
                : `Kelola susunan section, visibilitas, dan metadata SEO untuk halaman /${page.slug}.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onEditPage}
              className="h-9 gap-1.5 rounded-xl border-slate-200 dark:border-slate-800 text-xs font-semibold"
            >
              <Edit2 className="size-3.5" />
              <span>Edit Halaman</span>
            </Button>

            {isRedirect && page.redirect_url ? (
              <Button
                size="sm"
                nativeButton={false}
                render={
                  <a
                    href={page.redirect_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                className="h-9 gap-1.5 rounded-xl px-3.5 text-xs font-semibold shadow-xs"
              >
                <ExternalLink className="size-3.5" />
                <span>Buka URL Tujuan</span>
              </Button>
            ) : null}

            {!isRedirect ? (
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href={`/pages/${page.id}/sections/create`} />}
                className="h-9 gap-1.5 rounded-xl px-3.5 text-xs font-semibold shadow-xs"
              >
                <Plus className="size-4" />
                <span>Tambah Section</span>
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {isRedirect ? (
        <Card className="rounded-2xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/40 p-4">
          <span className="text-[10px] font-bold tracking-wider text-amber-700 dark:text-amber-300 uppercase">
            URL Tujuan Redirect
          </span>
          {page.redirect_url ? (
            <a
              href={page.redirect_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex max-w-full items-center gap-1.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-primary"
            >
              <span className="truncate">{page.redirect_url}</span>
              <ExternalLink className="size-3.5 shrink-0" />
            </a>
          ) : (
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Belum diatur</p>
          )}
        </Card>
      ) : (
        <Card className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/70 p-4 sm:grid-cols-2">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Meta Title SEO
            </span>
            <p className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              {page.meta_title ?? "Belum diatur"}
            </p>
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Meta Description SEO
            </span>
            <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
              {page.meta_desc ?? "Belum diatur"}
            </p>
          </div>
        </Card>
      )}
    </>
  );
}
