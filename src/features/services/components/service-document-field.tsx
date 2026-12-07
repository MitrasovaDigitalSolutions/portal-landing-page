"use client";

import { useRef, type ChangeEvent } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { ServiceDocumentPreview } from "@/features/services/components/service-document-preview";
import type { ServiceFormValues } from "@/features/services/schemas/service.schemas";
import {
  SERVICE_DOCUMENT_ACCEPT,
  SERVICE_DOCUMENT_EXTENSIONS,
  SERVICE_DOCUMENT_MAX_BYTES,
} from "@/features/services/utils/service-form";
import type { ServiceItem } from "@/types/cms.types";
import { resolveMediaUrl } from "@/utils/media";

interface ServiceDocumentFieldProps {
  service: ServiceItem | null;
}

function validateServiceDocumentFile(file: File): string | null {
  const ext = file.name.split(".").pop()?.trim().toLowerCase() ?? "";
  if (!SERVICE_DOCUMENT_EXTENSIONS.has(ext)) {
    return "Format dokumen tidak didukung. Gunakan PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, CSV, atau TXT.";
  }
  if (file.size > SERVICE_DOCUMENT_MAX_BYTES) {
    return "Ukuran dokumen maksimal 10 MB.";
  }
  return null;
}

export function ServiceDocumentField({
  service,
}: ServiceDocumentFieldProps): React.JSX.Element {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const {
    control,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext<ServiceFormValues>();

  const [selectedFile, removeDocument] = useWatch({
    control,
    name: ["document", "remove_document"],
  });

  const resolvedExistingUrl = resolveMediaUrl(
    service?.document_url,
    service?.document_path
  );
  const errorMessage = errors.document?.message;

  const openFilePicker = (): void => {
    inputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const validationError = validateServiceDocumentFile(file);
    if (validationError) {
      setError("document", { type: "manual", message: validationError });
      return;
    }

    clearErrors("document");
    setValue("document", file, { shouldDirty: true });
    setValue("remove_document", false, { shouldDirty: true });
  };

  const handleClearSelectedFile = (): void => {
    clearErrors("document");
    setValue("document", null, { shouldDirty: true });
  };

  const handleMarkRemoved = (): void => {
    clearErrors("document");
    setValue("document", null, { shouldDirty: true });
    setValue("remove_document", true, { shouldDirty: true });
  };

  const handleUndoRemove = (): void => {
    clearErrors("document");
    setValue("remove_document", false, { shouldDirty: true });
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={SERVICE_DOCUMENT_ACCEPT}
        onChange={handleFileChange}
        className="sr-only"
      />
      <ServiceDocumentPreview
        service={service}
        selectedFile={selectedFile}
        resolvedExistingUrl={resolvedExistingUrl}
        removeDocument={removeDocument}
        onPickFile={openFilePicker}
        onClearSelected={handleClearSelectedFile}
        onMarkRemoved={handleMarkRemoved}
        onUndoRemove={handleUndoRemove}
      />
      {errorMessage ? (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
