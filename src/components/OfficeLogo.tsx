import { useLanguage } from '../context/LanguageContext';
import { OFFICE_IDENTITY } from '../data/officeData';

interface OfficeLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<OfficeLogoProps['size']>, string> = {
  sm: 'h-9 w-auto max-w-[140px]',
  md: 'h-11 w-auto max-w-[160px]',
  lg: 'h-24 w-auto max-w-[260px] sm:h-28 sm:max-w-[320px]',
};

export function OfficeLogo({ className = '', size = 'md' }: OfficeLogoProps) {
  const { t } = useLanguage();

  return (
    <img
      src={OFFICE_IDENTITY.logoUrl}
      alt={t.logoAlt}
      referrerPolicy="no-referrer"
      className={`shrink-0 object-contain ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
