"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceOptionalCardProps {
  title: string;
  description: string;
  badgeLabel: string;
  hasValue?: boolean;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function ServiceOptionalCard({
  title,
  description,
  badgeLabel,
  hasValue = false,
  defaultOpen = false,
  children,
}: ServiceOptionalCardProps): React.JSX.Element {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card shadow-xs">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/80"
      >
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h2>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{description}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
              hasValue
                ? "border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300"
                : "border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400"
            )}
          >
            {badgeLabel}
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-slate-400 transition-transform duration-150",
              open && "rotate-180"
            )}
          />
        </div>
      </button>

      {open ? (
        <div className="border-t border-slate-100 dark:border-slate-800/80 p-5">{children}</div>
      ) : null}
    </section>
  );
}
