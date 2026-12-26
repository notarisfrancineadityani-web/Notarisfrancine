import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { DocumentCategory } from '../data/officeData';

type FilterValue = 'all' | DocumentCategory;

export function DocumentsSection() {
  const { t } = useLanguage();
  const checklists = t.documents.checklists;

  const [filter, setFilter] = useState<FilterValue>('all');
  const [openId, setOpenId] = useState<string | null>(checklists[0]?.id ?? null);

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: 'all', label: t.documents.filters.all },
    { value: 'Notaris', label: t.documents.filters.notaris },
    { value: 'PPAT', label: t.documents.filters.ppat },
  ];

  const visibleChecklists =
    filter === 'all'
      ? checklists
      : checklists.filter((item) => item.category === filter);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleFilterChange = (nextFilter: FilterValue) => {
    setFilter(nextFilter);
    const matchesCurrent =
      nextFilter === 'all' ||
      checklists.some((item) => item.id === openId && item.category === nextFilter);
    if (!matchesCurrent) {
      const firstMatch = checklists.find((item) => item.category === nextFilter);
      setOpenId(firstMatch?.id ?? null);
    }
  };

  return (
    <section
      id="dokumen"
      aria-labelledby="judul-dokumen"
      className="border-t border-[#E4DED2] bg-[#F5F2EB]/60 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <h2
            id="judul-dokumen"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            {t.documents.title}
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />
          <p className="mt-6 text-[15px] leading-[1.75] text-[#524E46] sm:text-base">
            {t.documents.intro}
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label={t.documents.filterAria}
          className="mt-10 flex items-center gap-6 border-b border-[#E4DED2]"
        >
          {filterOptions.map((option) => {
            const isActive = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(option.value)}
                className={`relative whitespace-nowrap pb-3 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[#171614]'
                    : 'font-normal text-[#6E695F] hover:text-[#171614]'
                }`}
              >
                {option.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#8B6B2E] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Document checklist accordion */}
        <div className="mt-2 divide-y divide-[#E4DED2] border-b border-[#E4DED2]">
          {visibleChecklists.map((checklist) => {
            const isOpen = openId === checklist.id;
            const panelId = `panel-dokumen-${checklist.id}`;
            const triggerId = `tombol-dokumen-${checklist.id}`;

            return (
              <div key={checklist.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(checklist.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-[#8B6B2E]"
                  >
                    <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="font-serif text-lg font-medium text-[#171614] sm:text-xl">
                        {checklist.title}
                      </span>
                      <span className="text-xs tracking-[0.03em] text-[#6E695F]">
                        {t.documents.categoryLabels[checklist.category]}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={`h-5 w-5 shrink-0 text-[#8B6B2E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div>
                    <ul className="space-y-2.5 pb-6 pl-5 text-[15px] leading-[1.7] text-[#524E46]">
                      {checklist.items.map((doc) => (
                        <li
                          key={doc}
                          className="list-disc marker:text-[#8B6B2E]"
                        >
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Important note */}
        <p className="mt-8 border border-[#E4DED2] bg-[#FCFBF8] px-5 py-4 text-sm leading-[1.7] text-[#524E46]">
          <span className="font-medium text-[#171614]">{t.documents.noteLabel}</span>
          {t.documents.noteText}
        </p>
      </div>
    </section>
  );
}
