"use client";

import { Info } from "lucide-react";
import { SectionFieldControl } from "@/features/pages/components/section-field-control";
import type { SectionTypeDefinition } from "@/types/cms.types";

interface DynamicSectionFieldsProps {
  sectionType: SectionTypeDefinition | null;
  siteSlug: string;
}

export function DynamicSectionFields({
  sectionType,
  siteSlug,
}: DynamicSectionFieldsProps): React.JSX.Element | null {
  if (!sectionType) {
    return null;
  }

  if (sectionType.fields.length === 0) {
    return (
      <div className="flex items-start gap-2.5 rounded-xl border border-blue-200/80 dark:border-blue-800/60 bg-blue-50/70 dark:bg-blue-950/40 px-3.5 py-3 text-xs text-blue-900 dark:text-blue-100">
        <Info className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400" />
        <p>
          Tipe <strong>{sectionType.name}</strong> tidak membutuhkan field
          payload tambahan. Silakan isi teks utama pada kolom{" "}
          <strong>Isi / Deskripsi Konten</strong> di atas.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/70 p-4">
      <div className="border-b border-slate-200/80 dark:border-slate-800 pb-2">
        <h4 className="text-xs font-bold tracking-wide text-slate-800 dark:text-slate-200 uppercase">
          Konfigurasi Konten — {sectionType.name}
        </h4>
        {sectionType.description ? (
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {sectionType.description}
          </p>
        ) : null}
      </div>

      <div className="space-y-3.5">
        {sectionType.fields.map((field) => (
          <SectionFieldControl
            key={field.name}
            field={field}
            fieldPrefix="payload"
            siteSlug={siteSlug}
          />
        ))}
      </div>
    </div>
  );
}
