"use client";

import { ExternalLink, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PageDetail } from "@/types/cms.types";

interface PageRedirectNoticeCardProps {
  page: PageDetail;
  onEditPage: () => void;
}

export function PageRedirectNoticeCard({
  page,
  onEditPage,
}: PageRedirectNoticeCardProps): React.JSX.Element {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/40 px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl border border-amber-200 bg-white text-amber-600 shadow-xs">
        <ExternalLink className="size-5" />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-bold text-slate-900">
          Mode Halaman Redirect Aktif
        </p>
        <p className="max-w-md text-xs leading-relaxed text-slate-600">
          Halaman ini hanya mengarahkan pengunjung ke URL eksternal sehingga
          tidak memiliki konten section.
        </p>
      </div>

      {page.redirect_url ? (
        <a
          href={page.redirect_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-amber-800 transition-colors hover:border-amber-300 hover:bg-amber-50"
        >
          <span className="truncate">{page.redirect_url}</span>
          <ExternalLink className="size-3.5 shrink-0" />
        </a>
      ) : null}

      <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
        <Button
          size="sm"
          onClick={onEditPage}
          className="h-9 gap-1.5 rounded-xl px-4 text-xs font-semibold"
        >
          <Settings2 className="size-3.5" />
          <span>Edit Pengaturan Redirect</span>
        </Button>

        {page.redirect_url ? (
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <a
                href={page.redirect_url}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-9 gap-1.5 rounded-xl border-slate-200 bg-white px-3.5 text-xs font-semibold"
          >
            <ExternalLink className="size-3.5" />
            <span>Buka URL Tujuan</span>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
