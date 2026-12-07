"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { FormFeatureList } from "@/components/forms/form-feature-list";
import { FormImageUpload } from "@/components/forms/form-image-upload";
import { FormInput } from "@/components/forms/form-input";
import { FormInputNumber } from "@/components/forms/form-input-number";
import {
  FormMultiImageUpload,
  type ExistingGalleryItem,
} from "@/components/forms/form-multi-image-upload";
import { FormRichText } from "@/components/forms/form-rich-text";
import { FormTextarea } from "@/components/forms/form-textarea";
import { ServiceDocumentField } from "@/features/services/components/service-document-field";
import { ServiceOptionalCard } from "@/features/services/components/service-optional-card";
import type { ServiceFormValues } from "@/features/services/schemas/service.schemas";
import {
  formatServiceCurrencyPreview,
  getDocumentExtensionLabel,
  hasOptionalServiceExtras,
  hasServiceBodyContent,
  hasServiceDocument,
} from "@/features/services/utils/service-form";
import type { ServiceItem } from "@/types/cms.types";

interface ServiceEditorMainFieldsProps {
  service: ServiceItem | null;
}

interface MainFieldState {
  hasExtras: boolean;
  extrasBadge: string;
  hasDoc: boolean;
  docBadge: string;
  existingDoc: string | null;
  existingGallery: ExistingGalleryItem[];
}

function resolveMainFieldState(params: {
  service: ServiceItem | null;
  pricePreview: string | null;
  slug: string;
  icon: File | null;
  documentFile: File | null;
  removeDocument: boolean;
}): MainFieldState {
  const { service, pricePreview, slug, icon, documentFile, removeDocument } = params;
  const existingIcon = service?.icon_url ?? service?.icon_path ?? null;
  const existingDoc = service?.document_path ?? service?.document_url ?? null;
  const hasDoc = hasServiceDocument(service, documentFile, removeDocument);
  const hasExtras = Boolean(pricePreview) || slug.trim().length > 0 || icon instanceof File || Boolean(existingIcon);

  let extrasBadge = "Opsional";
  if (pricePreview) extrasBadge = pricePreview;
  else if (hasExtras) extrasBadge = "Terisi";

  let docBadge = "Opsional";
  if (documentFile instanceof File) docBadge = getDocumentExtensionLabel(documentFile.name);
  else if (removeDocument && existingDoc) docBadge = "Akan dihapus";
  else if (existingDoc) docBadge = getDocumentExtensionLabel(existingDoc);

  const savedGallery = service?.image_urls && service.image_urls.length > 0 ? service.image_urls : (service?.images ?? []);
  const existingGallery = savedGallery.map((url, idx) => ({ id: idx, url }));
  return { hasExtras, extrasBadge, hasDoc, docBadge, existingDoc, existingGallery };
}

export function ServiceEditorMainFields({
  service,
}: ServiceEditorMainFieldsProps): React.JSX.Element {
  const { control } = useFormContext<ServiceFormValues>();
  const [body, price, priceNote, slug, icon, documentFile, removeDocument] = useWatch({
    control,
    name: ["body", "price", "price_note", "slug", "icon", "document", "remove_document"],
  });

  const hasBody = hasServiceBodyContent(body);
  const pricePreview = formatServiceCurrencyPreview(price, priceNote);
  const { hasExtras, extrasBadge, hasDoc, docBadge, existingDoc, existingGallery } =
    resolveMainFieldState({ service, pricePreview, slug, icon, documentFile, removeDocument });

  return (
    <div className="space-y-5">
      <section className="space-y-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs">
        <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Informasi Utama & Keunggulan</h2>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Identitas inti produk/layanan beserta poin nilai tambah yang langsung tampil pada kartu dan rincian.
          </p>
        </div>

        <FormInput<ServiceFormValues> name="name" label="Nama Layanan" placeholder="Simpanan Berjangka Prima" required />
        <FormTextarea<ServiceFormValues> name="short_desc" label="Ringkasan Singkat" placeholder="Deskripsi 1-2 kalimat untuk kartu layanan..." rows={3} maxLength={300} required />
        <FormFeatureList<ServiceFormValues> name="features" label="Fitur & Keunggulan Layanan" helperText="Tekan Enter atau klik Tambah Poin untuk menambahkan daftar fitur." />
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs">
        <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Foto Utama & Galeri Layanan</h2>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Foto thumbnail tampil pada kartu katalog; galeri tambahan ditampilkan pada halaman detail layanan.
          </p>
        </div>

        <FormImageUpload<ServiceFormValues> name="thumbnail" label="Foto Thumbnail" initialUrl={service?.thumbnail_url ?? service?.thumbnail_path} aspectHint="16:9" />
        <FormMultiImageUpload<ServiceFormValues>
          name="images"
          label="Galeri Foto Tambahan (Opsional)"
          existingImages={existingGallery}
          maxFiles={12}
          maxSizeMB={10}
          helperText="Maks. 10 MB per foto (JPG, PNG, WEBP). Mengunggah foto baru akan menggantikan seluruh galeri tersimpan saat ini."
        />
      </section>

      <ServiceOptionalCard
        title="Deskripsi Lengkap (Opsional)"
        description="Penjelasan mendalam, syarat layanan, atau informasi detail di halaman produk."
        badgeLabel={hasBody ? "Terisi" : "Opsional"}
        hasValue={hasBody}
        defaultOpen={hasServiceBodyContent(service?.body)}
      >
        <FormRichText<ServiceFormValues> name="body" placeholder="Jelaskan detail produk/layanan secara komprehensif..." />
      </ServiceOptionalCard>

      <ServiceOptionalCard
        title="Dokumen Lampiran (Opsional)"
        description="Lampirkan file brosur, katalog harga, atau proposal (PDF, Office, CSV, TXT, maks. 10 MB)."
        badgeLabel={docBadge}
        hasValue={hasDoc}
        defaultOpen={Boolean(existingDoc)}
      >
        <ServiceDocumentField service={service} />
      </ServiceOptionalCard>

      <ServiceOptionalCard
        title="Harga, Ikon & Slug URL (Opsional)"
        description="Tambahkan estimasi harga mulai, slug khusus, atau ikon pendukung bila diperlukan."
        badgeLabel={extrasBadge}
        hasValue={hasExtras}
        defaultOpen={hasOptionalServiceExtras(service)}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInputNumber<ServiceFormValues> name="price" label="Harga (Opsional)" leftAddon="Rp" thousandSeparator min={0} fallbackValue={null} placeholder="75.000" helperText="Kosongkan bila tanpa harga." />
            <FormInput<ServiceFormValues> name="price_note" label="Keterangan Harga" placeholder="/pcs" maxLength={30} helperText="Contoh: /pcs, per lusin, mulai dari." />
          </div>
          <FormInput<ServiceFormValues> name="slug" label="Slug URL (Opsional)" placeholder="Otomatis dari nama layanan" />
          <FormImageUpload<ServiceFormValues> name="icon" label="File Ikon (Opsional)" initialUrl={service?.icon_url ?? service?.icon_path} aspectHint="1:1" />
        </div>
      </ServiceOptionalCard>
    </div>
  );
}
