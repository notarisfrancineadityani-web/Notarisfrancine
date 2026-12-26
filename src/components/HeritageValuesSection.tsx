import { useLanguage } from '../context/LanguageContext';

export function HeritageValuesSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="judul-warisan"
      className="relative bg-[#F5F2EB]/70 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8B6B2E] uppercase">
              {t.heritage.eyebrow}
            </p>
            <h2
              id="judul-warisan"
              className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
            >
              {t.heritage.title}
            </h2>
            <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.75] text-[#524E46] lg:col-span-5 lg:justify-self-end">
            {t.heritage.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {t.heritage.items.map((item) => (
            <article key={item.title} className="group flex flex-col">
              <div className="relative overflow-hidden border border-[#E4DED2] bg-[#FCFBF8] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9E4D8]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition ?? 'center center' }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-serif text-xl font-medium text-[#171614]">
                  {item.title}
                </h3>
                <div className="mt-2 h-px w-8 bg-[#8B6B2E]/60" aria-hidden="true" />
                <p className="mt-3 text-[15px] leading-[1.7] text-[#524E46]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
