import { useLanguage } from '../context/LanguageContext';

export function ServiceProcessSection() {
  const { t } = useLanguage();

  return (
    <section
      id="alur"
      aria-labelledby="judul-alur"
      className="bg-kawung relative border-t border-[#E4DED2] bg-[#FCFBF8] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="judul-alur"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            {t.process.title}
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />
          <p className="mt-6 text-[15px] leading-[1.75] text-[#524E46] sm:text-base">
            {t.process.intro}
          </p>
        </div>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.process.steps.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col border-t border-[#E4DED2] pt-6 lg:border-t-0 lg:pt-0"
            >
              {/* Top horizontal connector line on desktop */}
              <div className="hidden items-center lg:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 shrink-0 rotate-45 border border-[#8B6B2E] bg-[#FCFBF8]" />
                {index < t.process.steps.length - 1 ? (
                  <span className="ml-3 h-px flex-1 bg-[#E4DED2]" />
                ) : (
                  <span className="ml-3 h-px w-10 bg-[#8B6B2E]/40" />
                )}
              </div>

              <span className="mt-0 font-serif text-3xl font-normal tracking-[0.04em] text-[#8B6B2E] tabular-nums lg:mt-6">
                {step.number}
              </span>
              <h3 className="mt-3 font-serif text-xl leading-[1.3] font-medium text-[#171614]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-[#524E46]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
