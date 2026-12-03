"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import BaseModal from "./BaseModal";
import type { LegalTermsContent } from "@/config/pl/legal";

interface TermsModalProps {
  terms: LegalTermsContent;
}

export default function TermsModal({ terms }: TermsModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="text-xs text-gray-500 hover:text-brand-primary underline underline-offset-4 transition-colors cursor-pointer"
      >
        {terms.title}
      </button>

      <BaseModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        closeLabel={terms.closeLabel}
        maxWidth="max-w-2xl"
      >
        <div className="flex flex-col max-h-[85vh]">
          <div className="px-6 pt-6 pb-4 pr-14 border-b border-zinc-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
              {terms.subtitle}
            </p>
            <h2 className="mt-1 text-xl font-bold text-gray-900">
              {terms.title}
            </h2>
          </div>

          <div className="px-6 py-5 overflow-y-auto space-y-4 text-sm text-gray-700 leading-relaxed">
            <p className="font-medium text-gray-800">{terms.intro}</p>
            <ol className="list-decimal pl-5 space-y-2.5">
              {terms.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="pt-2 text-xs italic text-gray-500">
              {terms.effectiveDate}
            </p>
          </div>

          <div className="px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
            <a
              href={terms.pdfUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:opacity-90 transition-opacity"
            >
              <Download size={14} />
              <span>{terms.downloadPdfLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              {terms.closeLabel}
            </button>
          </div>
        </div>
      </BaseModal>
    </>
  );
}
