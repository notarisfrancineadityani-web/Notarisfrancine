import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { EDUCATION_LIST, OFFICE_IDENTITY } from '../data/officeData';

export function ProfileSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="profil"
      aria-labelledby="judul-profil"
      className="bg-kawung border-t border-[#E4DED2] bg-[#F5F2EB]/65 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2
            id="judul-profil"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            {t.profile.title}
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />

          <div className="mt-7 max-w-[65ch] space-y-5 text-[15px] leading-[1.8] text-[#524E46] sm:text-base">
            <p>
              {t.profile.introPrefix ? `${t.profile.introPrefix} ` : ''}
              {t.officeTitle} {OFFICE_IDENTITY.officialName} {t.profile.introMiddle}{' '}
              <span className="font-medium text-[#171614]">{OFFICE_IDENTITY.workArea}</span>,{' '}
              {t.profile.introSuffix}
            </p>
            {t.profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-[#E4DED2] pt-8">
            <h3 className="font-serif text-xl font-medium text-[#171614]">
              {t.profile.educationTitle}
            </h3>
            <ul className="mt-4 divide-y divide-[#E4DED2] border-t border-b border-[#E4DED2]">
              {EDUCATION_LIST.map((edu) => (
                <li
                  key={`${edu.year}-${edu.institution}`}
                  className="grid grid-cols-[4rem_1fr] gap-4 py-4 sm:grid-cols-[4.5rem_1fr]"
                >
                  <span className="font-serif text-[15px] font-medium text-[#8B6B2E] tabular-nums">
                    {edu.year}
                  </span>
                  <div className="text-[15px] leading-[1.6]">
                    <p className="font-medium text-[#171614]">{edu.institution}</p>
                    <p className="mt-0.5 text-[#524E46]">
                      {edu.degree} ({edu.distinction})
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <figure className="overflow-hidden border border-[#E4DED2] bg-[#FCFBF8]">
            {!imageError ? (
              <img
                src={OFFICE_IDENTITY.interiorImagePath}
                alt={t.profile.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImageError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div
                aria-label={t.profile.fallbackAria}
                className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F5F2EB] px-8 text-center"
              >
                <div className="mb-3 h-px w-12 bg-[#8B6B2E]/60" aria-hidden="true" />
                <p className="font-serif text-lg text-[#171614]">{t.officeTitle}</p>
                <p className="mt-1 text-sm text-[#524E46]">{t.profile.fallbackLocation}</p>
              </div>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
