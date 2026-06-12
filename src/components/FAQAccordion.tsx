import { useState } from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIdx(openIdx === i ? null : i);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={i}
            className={`rounded-xl border transition-all duration-200 ${
              isOpen
                ? 'border-dh-blue shadow-md shadow-blue-50'
                : 'border-dh-border hover:border-dh-navy-600 hover:shadow-sm'
            }`}
          >
            <button
              className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 cursor-pointer group"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
            >
              <span
                className={`font-heading font-semibold text-[15px] leading-snug transition-colors duration-200 ${
                  isOpen ? 'text-dh-blue' : 'text-dh-navy group-hover:text-dh-blue'
                }`}
              >
                {item.question}
              </span>
              <span
                className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? 'border-dh-blue bg-dh-blue text-white rotate-45'
                    : 'border-dh-border text-dh-muted group-hover:border-dh-navy-600'
                }`}
                aria-hidden="true"
              >
                <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="px-6 pb-5 text-dh-muted text-[14.5px] leading-relaxed border-t border-dh-border pt-4">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
