import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { OFFICE_IDENTITY } from '../data/officeData';

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_IDENTITY.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="judul-kontak"
      className="bg-[#FCFBF8] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="judul-kontak"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            {t.contact.title}
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />
          <p className="mt-6 text-[15px] leading-[1.75] text-[#524E46] sm:text-base">
            {t.contact.intro}
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <dl className="divide-y divide-[#E4DED2] border-t border-b border-[#E4DED2]">
              <div className="py-5">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#6E695F]">
                  {t.contact.addressLabel}
                </dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-[#171614]">
                  {OFFICE_IDENTITY.address}
                </dd>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#8B6B2E] transition-colors duration-150 hover:text-[#6E5321]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {t.contact.addressCopied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {t.contact.copyAddress}
                      </>
                    )}
                  </button>
                  <a
                    href={OFFICE_IDENTITY.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#524E46] transition-colors duration-150 hover:text-[#171614]"
                  >
                    {t.contact.openMaps}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#6E695F]">
                  {t.contact.workAreaLabel}
                </dt>
                <dd className="mt-2 text-[15px] text-[#171614]">
                  {OFFICE_IDENTITY.workArea}
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#6E695F]">
                  {t.contact.phoneLabel}
                </dt>
                <dd className="mt-2 text-[15px] tabular-nums">
                  <a
                    href={`tel:${OFFICE_IDENTITY.phoneHref}`}
                    className="border-b border-[#E4DED2] pb-0.5 text-[#171614] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#8B6B2E]"
                  >
                    {OFFICE_IDENTITY.phoneDisplay}
                  </a>
                </dd>
                <div className="mt-3">
                  <a
                    href={OFFICE_IDENTITY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#8B6B2E] transition-colors duration-150 hover:text-[#6E5321]"
                  >
                    {t.contact.whatsappCta}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#6E695F]">
                  {t.contact.emailLabel}
                </dt>
                <dd className="mt-2 text-[15px]">
                  <a
                    href={`mailto:${OFFICE_IDENTITY.email}`}
                    className="border-b border-[#E4DED2] pb-0.5 text-[#171614] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#8B6B2E]"
                  >
                    {OFFICE_IDENTITY.email}
                  </a>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#6E695F]">
                  {t.contact.hoursLabel}
                </dt>
                <dd className="mt-2 space-y-1 text-[15px] text-[#171614] tabular-nums">
                  {t.contact.openingHours.map((item) => (
                    <div key={item.days} className="flex items-baseline justify-between gap-4">
                      <span>{item.days}</span>
                      <span className={item.closed ? 'text-[#6E695F]' : ''}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="h-full min-h-[320px] overflow-hidden border border-[#E4DED2] bg-[#F5F2EB] sm:min-h-[380px]">
              <iframe
                title={t.contact.mapTitle}
                src={OFFICE_IDENTITY.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[320px] w-full border-0 sm:min-h-[380px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
