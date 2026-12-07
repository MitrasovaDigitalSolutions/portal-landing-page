"use client";

import { ExternalLink, FileText, RefreshCw, RotateCcw, Trash2, Upload, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  extractDocumentFileName,
  formatDocumentSize,
  getDocumentExtensionLabel,
} from "@/features/services/utils/service-form";
import type { ServiceItem } from "@/types/cms.types";

interface ServiceDocumentPreviewProps {
  service: ServiceItem | null;
  selectedFile: File | null;
  resolvedExistingUrl: string | null;
  removeDocument: boolean;
  onPickFile: () => void;
  onClearSelected: () => void;
  onMarkRemoved: () => void;
  onUndoRemove: () => void;
}

export function ServiceDocumentPreview({
  service,
  selectedFile,
  resolvedExistingUrl,
  removeDocument,
  onPickFile,
  onClearSelected,
  onMarkRemoved,
  onUndoRemove,
}: ServiceDocumentPreviewProps): React.JSX.Element {
  if (selectedFile instanceof File) {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-solid text-[10px] font-extrabold text-white shadow-2xs">
            {getDocumentExtensionLabel(selectedFile.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
              {selectedFile.name}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {formatDocumentSize(selectedFile.size)} • Siap diunggah
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant="info">Baru dipilih</Badge>
          <Button type="button" variant="outline" size="xs" onClick={onPickFile}>
            <RefreshCw className="size-3" />
            <span>Ganti</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onClearSelected}
            className="text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
          >
            <X className="size-3.5" />
            <span>Batal</span>
          </Button>
        </div>
      </div>
    );
  }

  if (resolvedExistingUrl && !removeDocument) {
    const existingSource = service?.document_path ?? service?.document_url;
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-card text-[10px] font-extrabold text-primary">
            {getDocumentExtensionLabel(existingSource)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
              {extractDocumentFileName(existingSource)}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <Badge variant="success">Tersimpan</Badge>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="xs"
            nativeButton={false}
            render={<a href={resolvedExistingUrl} target="_blank" rel="noopener noreferrer" />}
          >
            <ExternalLink className="size-3" />
            <span>Lihat / Unduh</span>
          </Button>
          <Button type="button" variant="outline" size="xs" onClick={onPickFile}>
            <RefreshCw className="size-3" />
            <span>Ganti</span>
          </Button>
          <Button type="button" variant="destructive" size="xs" onClick={onMarkRemoved}>
            <Trash2 className="size-3" />
            <span>Hapus</span>
          </Button>
        </div>
      </div>
    );
  }

  if (resolvedExistingUrl && removeDocument) {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/40 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2.5 text-amber-800 dark:text-amber-200">
          <FileText className="size-4 shrink-0" />
          <p className="text-xs font-medium">
            Dokumen lampiran akan dihapus saat perubahan disimpan.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button type="button" variant="outline" size="xs" onClick={onUndoRemove}>
            <RotateCcw className="size-3" />
            <span>Batalkan</span>
          </Button>
          <Button type="button" variant="outline" size="xs" onClick={onPickFile}>
            <Upload className="size-3" />
            <span>Unggah Pengganti</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPickFile}
      className="flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/70 p-5 text-center transition-colors hover:border-primary/50 hover:bg-slate-100/60 dark:hover:bg-slate-800"
    >
      <Upload className="size-6 text-slate-400" />
      <span className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
        Pilih dokumen lampiran (pricing guide, katalog, proposal)
      </span>
      <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
        PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, CSV, TXT • Maks. 10 MB
      </span>
    </button>
  );
}
