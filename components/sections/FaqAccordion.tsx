"use client";

import { useId, useState } from "react";

import type { FaqView } from "@/types/content";

export function FaqAccordion({ faqs }: { faqs: FaqView[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const baseId = useId();

  return (
    <div className="divide-nude-soft border-nude-soft divide-y border-y">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const buttonId = `${baseId}-btn-${faq.id}`;
        const panelId = `${baseId}-panel-${faq.id}`;
        return (
          <div key={faq.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-espresso font-serif text-lg">{faq.question}</span>
                <span aria-hidden="true" className="text-champagne-dark shrink-0 text-xl">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="text-espresso-soft/85 pb-5 text-sm leading-relaxed"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
