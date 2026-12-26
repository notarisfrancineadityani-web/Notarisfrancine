import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HERO_SLIDES, OFFICE_IDENTITY } from '../data/officeData';

const SLIDE_INTERVAL_MS = 6500;

export function Hero() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="relative overflow-hidden bg-[#FCFBF8]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative grid w-full lg:grid-cols-[54%_46%]">
        {/* Left: Full-bleed Indonesian cultural heritage photography */}
        <div className="relative flex flex-col bg-[#FCFBF8]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E4D8] sm:aspect-[16/10] lg:aspect-auto lg:h-[500px] xl:h-[560px]">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt[lang]}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  aria-hidden={!isActive}
                  style={{ objectPosition: slide.objectPosition ?? 'center center' }}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                />
              );
            })}
            {/* Subtle edge veil so the overlapping ribbon remains crisp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#171614]/20 to-transparent lg:hidden"
            />
          </div>

          {/* Minimal gallery controls */}
          <div className="flex items-center bg-[#FCFBF8] px-5 py-2 sm:px-8 lg:pl-8 lg:pr-4">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.hero.prevSlideAria}
                className="inline-flex h-7 w-7 items-center justify-center text-[#6E695F] transition-colors duration-150 hover:text-[#171614]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="text-[11px] tracking-[0.08em] text-[#6E695F] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.hero.nextSlideAria}
                className="inline-flex h-7 w-7 items-center justify-center text-[#6E695F] transition-colors duration-150 hover:text-[#171614]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Broken-white editorial statement panel */}
        <div className="relative flex flex-col justify-center bg-[#F3EFE7] px-6 pt-14 pb-14 sm:px-12 sm:pt-18 sm:pb-16 lg:h-[500px] lg:px-12 lg:pt-24 lg:pb-14 xl:h-[560px] xl:px-16">
          {/* Mobile ribbon accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-0 h-4 w-[72%] bg-[#8B6B2E] [clip-path:polygon(16px_0,100%_0,100%_100%,0_100%)] lg:hidden"
          />
          {/* Minimal typographic composition echoing reference layout */}
          <div className="relative z-10 max-w-lg">
            <h1 id="judul-utama" className="font-sans">
              <span className="block text-[clamp(1.05rem,1.8vw,1.45rem)] leading-[1.45] font-normal tracking-[0.14em] text-[#524E46]">
                {t.hero.eyebrowTop}
              </span>
              <span className="mt-2 block font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.1] font-normal tracking-[0.12em] text-[#8B6B2E]">
                {t.hero.emphasis}
              </span>
              <span className="mt-2 block text-xs font-normal tracking-[0.12em] text-[#524E46] sm:text-sm">
                SH, MCL (Cantab), MKn
              </span>
            </h1>

            <p className="mt-6 text-xs tracking-[0.14em] text-[#6E695F] uppercase">
              {t.hero.eyebrowBottom}
            </p>

            <p className="mt-3 max-w-md text-sm leading-[1.7] text-[#524E46]">
              {OFFICE_IDENTITY.address}
            </p>

            <div className="mt-8">
              <a
                href="#kontak"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#171614] bg-[#171614] px-7 py-2.5 text-sm font-medium tracking-[0.06em] text-[#FCFBF8] transition-colors duration-150 hover:border-[#8B6B2E] hover:bg-[#8B6B2E]"
              >
                {t.hero.cta}
              </a>
            </div>
          </div>

          {/* Offset twin square motif inspired by reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-8 hidden flex-col items-end sm:flex lg:right-8 lg:bottom-10"
          >
            <div className="mr-7 h-5 w-5 bg-[#FCFBF8]" />
            <div className="h-7 w-7 bg-[#8B6B2E]" />
          </div>
        </div>

        {/* Overlapping slanted ribbon bar extending across the photo seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[5.5%] right-0 z-20 hidden h-6 w-[60%] bg-[#8B6B2E] [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%)] lg:block xl:h-7"
        />
      </div>

      {/* Subtle architectural stepped rule leading into Profile section */}
      <div aria-hidden="true" className="relative h-8 w-full bg-[#FCFBF8] sm:h-10 lg:h-12">
        <div className="mx-auto flex h-full max-w-6xl justify-end px-5 sm:px-8">
          <div className="flex h-full w-40 items-start justify-end">
            <div className="h-full w-full border-t-[6px] border-l-[6px] border-[#ECE7DC]" />
          </div>
        </div>
      </div>
    </section>
  );
}
